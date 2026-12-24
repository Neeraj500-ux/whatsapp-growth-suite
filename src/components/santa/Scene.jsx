import { useEffect, useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Shadow } from '@react-three/drei/core/Shadow.js'
import { createSanta } from './character'
import { release } from './geometry'
import { director } from './motion'
import { createFestivities } from './festivities'

const cameraOptions = { position: [0, 0, 12], fov: 26, near: 5, far: 20 }
const rendererOptions = { antialias: true, alpha: true, powerPreference: 'low-power' }

// Small procedural studio panorama. The three soft boxes are visible in
// polished leather, enamel and gold but the actual background stays clear.
function studio() {
  const w = 256, h = 128
  const pixels = new Float32Array(w * h * 4)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const v = y / h, u = x / w
      const panel = (cx, cy, rx, ry) => Math.exp(-(((u - cx) / rx) ** 6 + ((v - cy) / ry) ** 6))
      const key = panel(0.859, 0.66, 0.061, 0.16) * 4.3
      const fill = panel(0.557, 0.58, 0.038, 0.215) * 2.5
      const rim = panel(0.314, 0.62, 0.087, 0.103) * 4.2
      const base = 0.069 + v * 0.22 + key
      pixels.set([base + fill + rim, base + fill + rim * 0.62, base * 1.07 + fill * 1.3 + rim * 0.28, 1], (w * y + x) * 4)
    }
  }
  const env = new THREE.DataTexture(pixels, w, h, THREE.RGBAFormat, THREE.FloatType)
  env.mapping = THREE.EquirectangularReflectionMapping
  env.needsUpdate = true
  return env
}

function Stage({ input, reduced, onReady }) {
  const { camera, size, scene, gl, invalidate } = useThree()
  const motion = useRef()
  const host = useRef()

  useLayoutEffect(() => {
    const rig = createSanta()
    const effects = createFestivities()
    const group = host.current
    const env = studio()
    scene.environment = env
    scene.environmentIntensity = 0.52
    gl.toneMappingExposure = 0.83
    group.add(rig.root, effects.root)
    const animate = director(rig)
    motion.current = (controls, dt, still) => effects.update(animate(controls, dt, still), dt, still)
    const controls = input.current
    controls.invalidate = invalidate
    return () => {
      controls.invalidate = undefined
      group.remove(rig.root, effects.root)
      release(effects.root)
      release(rig.root)
      scene.environment = null
      env.dispose()
    }
  }, [input, scene, gl, invalidate])

  useLayoutEffect(() => {
    const aspect = size.width / size.height
    const height = Math.max(5.79, 5.23 / aspect)
    camera.position.y = 0.052
    camera.position.z = height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)))
    camera.updateProjectionMatrix()
    invalidate()
  }, [camera, size, invalidate, reduced])

  useEffect(() => {
    const canvas = gl.domElement
    const hide = () => onReady(false)
    const show = () => { onReady(true); invalidate() }
    canvas.addEventListener('webglcontextlost', hide)
    canvas.addEventListener('webglcontextrestored', show)
    const frame = requestAnimationFrame(show)
    return () => {
      cancelAnimationFrame(frame)
      canvas.removeEventListener('webglcontextlost', hide)
      canvas.removeEventListener('webglcontextrestored', show)
    }
  }, [gl, onReady, invalidate])

  useFrame((_, dt) => {
    motion.current(input.current, dt, reduced)
  })

  return (
    <>
      <hemisphereLight args={['#fff4f6', '#c7b3e6', 0.77]} />
      <directionalLight color="#fff1da" position={[-3.5, 5.7, 5]} intensity={2.58} castShadow
        shadow-mapSize={[512, 512]} shadow-normalBias={0.024} shadow-bias={-0.00045}
        shadow-camera-left={-3} shadow-camera-right={3} shadow-camera-top={3}
        shadow-camera-bottom={-3} shadow-camera-near={1} shadow-camera-far={14} />
      <directionalLight color="#ffc069" position={[3, 4, -3.7]} intensity={4.91} />
      <directionalLight color="#badcff" position={[4, 1.2, 4]} intensity={0.56} />
      <group ref={host} />
      <Shadow position={[0, -2.396, 0.012]} scale={[3.59, 1.99, 1]} color="#271738" opacity={0.32} />
      {[-1, 1].map(s => <Shadow key={s} position={[s * 0.54, -2.395, 0.182]}
        scale={[1.21, 1.52, 1]} color="#1c0b24" colorStop={0.32} opacity={0.52} />)}
    </>
  )
}

export default function Scene({ active, reduced, ...props }) {
  return (
    <Canvas
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
      gl={rendererOptions}
      camera={cameraOptions}
      shadows="soft"
      dpr={[1, window.matchMedia('(pointer: coarse)').matches ? 1.5 : 2]}
      frameloop={active && !reduced ? 'always' : 'demand'}
    >
      <Stage reduced={reduced} {...props} />
    </Canvas>
  )
}
