import { useEffect, useRef, useState } from 'react'
import { Code2, Globe, RefreshCw, Sparkles, TrendingUp, UserPlus, Zap } from 'lucide-react'
import Logo from './Logo'

/* Google Sheets style glyph: document with folded corner + grid */
function SheetsIcon({ size = 24, className = '', strokeWidth = 1.9, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M8.5 13h7M8.5 17h7M12 11v8" />
    </svg>
  )
}

/* CRM pipeline glyph: three kanban columns */
function PipelineIcon({ size = 24, className = '', strokeWidth = 1.9, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <rect x="3" y="4" width="5" height="10" rx="1.5" />
      <rect x="9.5" y="4" width="5" height="16" rx="1.5" />
      <rect x="16" y="4" width="5" height="7" rx="1.5" />
    </svg>
  )
}

/*
  Each tool has:
  - icon:      main icon that matches the tool
  - badge:     small secondary icon on the corner chip
  - gradient:  premium gradient for the icon tile
  - glow:      soft colored glow behind the tile / card corner
  - badgeText: color of the corner chip icon
*/
const tools = [
  {
    icon: SheetsIcon,
    badge: RefreshCw,
    label: 'Google Sheets',
    text: 'Sync leads and replies automatically.',
    gradient: 'from-[#4CC26B] via-[#1FA34F] to-[#188038]',
    glow: 'bg-[#1FA34F]',
    badgeText: 'text-[#188038]',
  },
  {
    icon: Globe,
    badge: UserPlus,
    label: 'Website',
    text: 'Capture new leads from your site.',
    gradient: 'from-sky-300 via-blue-500 to-blue-700',
    glow: 'bg-blue-500',
    badgeText: 'text-blue-600',
  },
  {
    icon: PipelineIcon,
    badge: TrendingUp,
    label: 'CRM',
    text: 'Move leads through your pipeline.',
    gradient: 'from-violet-400 via-brand to-brand-dark',
    glow: 'bg-brand',
    badgeText: 'text-brand-dark',
  },
  {
    icon: Code2,
    badge: Zap,
    label: 'Developer API',
    text: 'Build your own custom flows.',
    gradient: 'from-amber-300 via-orange-400 to-orange-600',
    glow: 'bg-orange-400',
    badgeText: 'text-orange-600',
  },
]

/* ------------------------------------------------------------------ */
/* Live animations (keyframes). Self-contained, no Tailwind config.    */
/* All of them switch off for people who prefer reduced motion.        */
/* ------------------------------------------------------------------ */
const css = `
@keyframes ig-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
@keyframes ig-blob  { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(24px,-18px) scale(1.1) } }
@keyframes ig-gradient { 0%,100% { background-position: 0% 50% } 50% { background-position: 100% 50% } }
@keyframes ig-flow  { 0% { top: 0; opacity: 0 } 15% { opacity: 1 } 85% { opacity: 1 } 100% { top: calc(100% - 6px); opacity: 0 } }
@keyframes ig-halo  { 0% { transform: scale(1); opacity: .45 } 100% { transform: scale(1.45); opacity: 0 } }
@keyframes ig-badge { 0%,100% { transform: translateY(0) scale(1) } 50% { transform: translateY(-2px) scale(1.08) } }

.ig-float    { animation: ig-float 3.4s ease-in-out infinite }
.ig-blob     { animation: ig-blob 12s ease-in-out infinite }
.ig-blob-2   { animation: ig-blob 15s ease-in-out infinite reverse }
.ig-gradient { background-size: 200% 100%; animation: ig-gradient 5s ease-in-out infinite }
.ig-flow     { animation: ig-flow 1.8s ease-in-out infinite }
.ig-halo     { animation: ig-halo 2.6s ease-out infinite }
.ig-badge    { animation: ig-badge 2.8s ease-in-out infinite }

@media (prefers-reduced-motion: reduce) {
  .ig-float, .ig-blob, .ig-blob-2, .ig-gradient, .ig-flow, .ig-halo, .ig-badge { animation: none !important }
  .ig-flow { display: none }
}
`

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/* True once the element has scrolled into view (fires only once). */
function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}

/* Fade + slide-up when scrolled into view. */
function Reveal({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-700 ease-out will-change-[opacity,transform] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Premium icon tile                                                   */
/* glow + pulsing halo + glossy gradient tile + floating corner badge  */
/* ------------------------------------------------------------------ */
function IconTile({ tool, index }) {
  const Icon = tool.icon
  const Badge = tool.badge

  return (
    <span className="relative inline-grid h-12 w-12 place-items-center transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:transform-none sm:h-14 sm:w-14">
      {/* soft colored glow behind the tile */}
      <span
        className={`pointer-events-none absolute inset-1 rounded-2xl opacity-40 blur-xl transition-opacity duration-300 group-hover:opacity-75 ${tool.glow}`}
        aria-hidden="true"
      />

      {/* pulsing halo ring */}
      <span
        className={`ig-halo pointer-events-none absolute inset-0 rounded-2xl ${tool.glow}`}
        style={{ animationDelay: `${index * 0.5}s` }}
        aria-hidden="true"
      />

      {/* glossy gradient tile */}
      <span
        className={`relative grid h-full w-full place-items-center overflow-hidden rounded-2xl bg-gradient-to-br text-white shadow-lg ring-1 ring-white/50 ${tool.gradient}`}
      >
        {/* top glass highlight */}
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/40 to-transparent"
          aria-hidden="true"
        />
        {/* inner border for depth */}
        <span
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/25"
          aria-hidden="true"
        />
        {/* shine sweep on hover */}
        <span
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%] motion-reduce:hidden"
          aria-hidden="true"
        />

        {/* main icon */}
        <span className="ig-float relative inline-flex" style={{ animationDelay: `${index * 0.4}s` }}>
          <Icon
            size={26}
            strokeWidth={1.9}
            className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
            aria-hidden="true"
          />
        </span>
      </span>

      {/* floating corner badge (secondary icon) */}
      <span
        className="ig-badge absolute -bottom-1.5 -right-1.5 grid h-5 w-5 place-items-center rounded-full bg-white shadow-md ring-2 ring-white sm:h-6 sm:w-6"
        style={{ animationDelay: `${index * 0.35 + 0.6}s` }}
        aria-hidden="true"
      >
        <Badge size={11} strokeWidth={2.4} className={tool.badgeText} />
      </span>
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Tool card                                                           */
/* ------------------------------------------------------------------ */
function ToolCard({ tool, index }) {
  const [ref, inView] = useInView(0.15)

  return (
    <li
      ref={ref}
      style={{ transitionDelay: inView ? `${index * 100}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-700 ease-out will-change-[opacity,transform] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      {/* Hover lives on the inner card so the stagger delay never slows it */}
      <div className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-brand/10 bg-white p-4 text-center shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/15 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5">
        {/* soft corner glow that picks up the tool color on hover */}
        <span
          className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20 ${tool.glow}`}
          aria-hidden="true"
        />

        <IconTile tool={tool} index={index} />

        <h3 className="relative mt-4 text-[15px] font-extrabold leading-tight text-ink sm:text-base">
          {tool.label}
        </h3>
        <p className="relative mt-1.5 text-xs leading-relaxed text-ink/65 sm:text-[13px]">{tool.text}</p>

        {/* Hover underline bar */}
        <span
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-orange-500 to-amber-400 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </div>
    </li>
  )
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export default function Integrations() {
  const [headingRef, headingInView] = useInView(0.4)

  return (
    <section id="integrations" className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20">
      <style>{css}</style>

      {/* Floating background blobs + dot grid */}
      <div className="ig-blob pointer-events-none absolute -left-24 top-10 -z-10 h-64 w-64 rounded-full bg-brand/10 blur-3xl sm:h-96 sm:w-96" />
      <div className="ig-blob-2 pointer-events-none absolute -right-24 bottom-10 -z-10 h-56 w-56 rounded-full bg-amber-300/20 blur-3xl sm:h-80 sm:w-80" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgb(124 58 237 / .12) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
        }}
      />

      <div className="container-x relative">
        {/* Heading: two controlled lines. The gradient line never wraps and
            its font size scales with the screen width, so it fits a 320px phone. */}
        <div ref={headingRef} className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-light px-2.5 py-1.5 text-[10px] font-extrabold tracking-wide text-brand-dark sm:px-3 sm:text-xs">
              <Sparkles size={13} className="shrink-0 text-orange-500" aria-hidden="true" />
              INTEGRATIONS
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mt-4 text-[clamp(1.2rem,5.8vw,2.75rem)] font-extrabold leading-[1.2] text-ink">
              <span className="block whitespace-nowrap">Connect Your</span>

              <span className="relative mt-1 inline-block whitespace-nowrap pb-3 sm:mt-2 sm:pb-4">
                <span className="ig-gradient inline-block bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 bg-clip-text pb-1 leading-[1.3] text-transparent">
                  Favourite Business Tools.
                </span>

                <svg
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className={`absolute bottom-0 left-0 h-2 w-full origin-left overflow-visible transition-transform duration-700 ease-out motion-reduce:scale-x-100 motion-reduce:transition-none sm:h-2.5 ${
                    headingInView ? 'scale-x-100 delay-500' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                >
                  <path
                    d="M2 8 Q75 0 150 6 T298 4"
                    fill="none"
                    stroke="rgb(250 204 21)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>
            </h2>
          </Reveal>

          <Reveal delay={200}>
            <p className="font-bold mx-auto mt-3 max-w-2xl text-base leading-relaxed text-ink/75 sm:mt-4 sm:text-[19px]">
              Integrate Crewflow with the tools you already use.
            </p>
          </Reveal>
        </div>

        {/* Hub: our product at the centre, a live signal flowing down to the tools */}
        <Reveal delay={150} className="mt-8 flex flex-col items-center sm:mt-10">
          <Logo
            size={44}
            className="relative rounded-2xl border border-brand/15 bg-white px-4 py-3 shadow-card"
          />

          <span
            className="relative block h-8 w-px bg-gradient-to-b from-brand/40 to-brand/10 sm:h-10"
            aria-hidden="true"
          >
            <span className="ig-flow absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-orange-500" />
          </span>
        </Reveal>

        {/* Tools: 2 columns on mobile, 4 on large screens */}
        <ul className="mx-auto mt-1 grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {tools.map((tool, i) => (
            <ToolCard key={tool.label} tool={tool} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}