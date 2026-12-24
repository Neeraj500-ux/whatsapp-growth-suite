import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import poster from './santa/santa.webp'

const Scene = lazy(() => import('./santa/Scene'))

class CanvasBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFailure() }
  render() { return this.state.failed ? null : this.props.children }
}

/* [left %, bottom %, width %, delay s, box colour, ribbon colour] */
const GIFTS = [
  [-6, 0, 27, 0, '#d61f2c', '#ffd166'],
  [14, -4, 18, 0.9, '#16803c', '#ffffff'],
  [79, 0, 27, 0.5, '#6d32d9', '#ffd166'],
  [68, -4, 18, 1.4, '#e8890c', '#d61f2c'],
]

const giftCss = `
@keyframes santa-gift { 0%,70%,100% { transform: translateY(0) } 85% { transform: translateY(-10%) } }
.santa-gift { position: absolute; z-index: 1; pointer-events: none; overflow: visible; animation: santa-gift 2.4s ease-in-out infinite; filter: drop-shadow(0 5px 4px rgb(0 0 0 / .3)) }
@media (prefers-reduced-motion: reduce) { .santa-gift { animation: none } }
`

/* 3D jaisa gift box: upar, baayin aur daayin side */
function Gift({ left, bottom, width, delay, color, ribbon }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="santa-gift"
      style={{ left: `${left}%`, bottom: `${bottom}%`, width: `${width}%`, animationDelay: `${delay}s` }}
    >
      <path d="M10 35 L50 52 V95 L10 78Z" fill={color} />
      <path d="M50 52 L90 35 V78 L50 95Z" fill={color} />
      <path d="M50 52 L90 35 V78 L50 95Z" fill="#000" opacity=".25" />
      <path d="M10 35 L50 18 L90 35 L50 52Z" fill={color} />
      <path d="M10 35 L50 18 L90 35 L50 52Z" fill="#fff" opacity=".22" />
      <path d="M26 41.8 L34 45.2 V88.2 L26 84.8Z M66 45.2 L74 41.8 V84.8 L66 88.2Z" fill={ribbon} />
      <path d="M26 28.2 L34 24.8 L74 41.8 L66 45.2Z M66 24.8 L74 28.2 L34 45.2 L26 41.8Z" fill={ribbon} />
      <path d="M50 34 C25 30 22 8 38 12 C46 15 50 26 50 34 C50 26 54 15 62 12 C78 8 75 30 50 34Z" fill={ribbon} stroke="#000" strokeOpacity=".2" />
      <circle cx="50" cy="33" r="5" fill={ribbon} stroke="#000" strokeOpacity=".25" />
    </svg>
  )
}

const clamp = n => Math.max(-1, Math.min(1, n))

// Some browsers expose the API while GPU rendering is disabled by policy.
// Check once before downloading the scene. The live canvas owns its context.
let webglAvailable
function canRender() {
  if (webglAvailable === undefined) {
    const gl = window.WebGL2RenderingContext && document.createElement('canvas').getContext('webgl2')
    webglAvailable = Boolean(gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  }
  return webglAvailable
}

export default function LaughingSanta({ size = 130 }) {
  const host = useRef(null)
  const pointer = useRef(null)
  const input = useRef({ x: 0, y: 0, turn: 0, tilt: 0, greet: 0, held: false })
  const [mounted, setMounted] = useState(false)
  const [active, setActive] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const timer = useRef()

  useEffect(() => {
    if (!window.ResizeObserver) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setReduced(media.matches)
    syncMotion()
    media.addEventListener('change', syncMotion)
    let visible = !window.IntersectionObserver
    const syncVisibility = () => {
      if (visible && !document.hidden) {
        if (!canRender()) {
          setFailed(true)
          return
        }
        setMounted(true)
      }
      setActive(visible && !document.hidden)
    }
    const observer = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncVisibility()
    })
    observer?.observe(host.current)
    syncVisibility()
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      observer?.disconnect()
      media.removeEventListener('change', syncMotion)
      document.removeEventListener('visibilitychange', syncVisibility)
      clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    const controls = input.current
    if (!active || reduced || failed) return
    const reset = () => { controls.x = controls.y = 0 }
    const follow = e => {
      if (e.pointerType === 'touch') return
      const bounds = host.current.getBoundingClientRect()
      const x = (e.clientX - bounds.left) / bounds.width - 0.5
      const y = (e.clientY - bounds.top) / bounds.height - 0.36
      const distance = Math.hypot(x, y)
      const range = Math.max(0.59, distance)
      const weight = Math.min(1, 2.3 / range)
      controls.x = x / range * weight
      controls.y = y / range * weight
    }
    window.addEventListener('pointermove', follow, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    return () => {
      window.removeEventListener('pointermove', follow)
      document.documentElement.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
      reset()
    }
  }, [active, reduced, failed])

  function greet() {
    const controls = input.current
    controls.greet++
    if (reduced) {
      controls.held = true
      controls.invalidate?.()
      clearTimeout(timer.current)
      timer.current = setTimeout(() => {
        controls.held = false
        controls.invalidate?.()
      }, 1100)
    }
  }

  function grab(e) {
    if (!e.isPrimary || e.button !== 0) return
    pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function turn(e) {
    const p = pointer.current
    if (p?.id !== e.pointerId) return
    const dx = e.clientX - p.x, dy = e.clientY - p.y
    if (Math.hypot(dx, dy) > 6) p.moved = true
    if (!p.moved || reduced) return
    const width = host.current.clientWidth || 1
    input.current.turn = clamp(dx * 2.35 / width) * 0.51
    input.current.tilt = clamp(dy * 2 / width) * 0.094
  }

  function release(e) {
    const p = pointer.current
    if (p?.id !== e.pointerId) return
    pointer.current = null
    input.current.turn = input.current.tilt = 0
    if (e.type === 'pointerup' && !p.moved) greet()
  }

  const interactive = !failed && ready
  return createPortal(
    // WhatsApp button wali hi line: neeche se barabar, baayin taraf
    <div
      className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
    <div
      ref={host}
      className="relative max-w-full select-none focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ width: `min(${size}px, 22vw)`, aspectRatio: '10 / 11', touchAction: 'pan-y pinch-zoom', cursor: interactive ? 'pointer' : undefined }}
      role={interactive ? 'button' : 'img'}
      aria-label={interactive ? 'Make Santa laugh and wave' : 'Smiling Santa Claus'}
      tabIndex={interactive ? 0 : undefined}
      onPointerDown={interactive ? grab : undefined}
      onPointerMove={turn}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onClick={e => { if (interactive && e.detail === 0) greet() }}
      onKeyDown={e => {
        if (interactive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          if (!e.repeat) greet()
        }
      }}
    >
      {!interactive && (
        <img className="pointer-events-none absolute inset-0 h-full w-full" src={poster} alt="" draggable={false} />
      )}
      {mounted && !failed && (
        <CanvasBoundary onFailure={() => setFailed(true)}>
          <Suspense fallback={null}>
            <Scene input={input} active={active} reduced={reduced} onReady={setReady} />
          </Suspense>
        </CanvasBoundary>
      )}

      {/* Santa ke aas-paas gifts */}
      <style>{giftCss}</style>
      {GIFTS.map(([left, bottom, width, delay, color, ribbon]) => (
        <Gift key={left} left={left} bottom={bottom} width={width} delay={delay} color={color} ribbon={ribbon} />
      ))}
    </div>
    </div>,
    document.body
  )
}