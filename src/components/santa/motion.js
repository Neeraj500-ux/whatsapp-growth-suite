import { MathUtils } from 'three'

const { sin, cos, exp, sqrt } = Math
const smooth = MathUtils.smoothstep
export const beats = [0.16, 0.64, 1.19]

// Exact underdamped spring step. No integration jumps when the tab resumes.
function spring(frequency, damping) {
  let value = 0, velocity = 0
  const drag = frequency * damping
  const w = frequency * sqrt(1 - damping ** 2)
  return (target, dt) => {
    const x = value - target
    const decay = exp(-drag * dt)
    const a = cos(w * dt), b = sin(w * dt) / w
    value = target + decay * (x * a + (velocity + drag * x) * b)
    velocity = decay * (velocity * a - (drag * velocity + frequency ** 2 * x) * b)
    return value
  }
}

export function director(rig) {
  const { root, body, torso, head, eyes, cheeks, mouth, moustache, beard, cap, tip, waving, resting } = rig
  const gazeX = spring(12, 0.86), gazeY = spring(12, 0.86)
  const yaw = spring(13, 0.82), pitch = spring(11, 0.87)
  const nod = spring(15, 0.71), flutter = spring(13, 0.54), sway = spring(8, 0.48)
  const tassel = spring(7, 0.39), wave = spring(12, 0.7)
  let t = 0, blinkAt = 1.8 + Math.random() * 2
  let start = 1.45, next = 12 + Math.random() * 6
  let last = 0
  return (input, delta, reduced) => {
    const dt = Math.min(delta, 0.06)
    if (!reduced) t += dt
    if (input.greet !== last || t >= next) {
      last = input.greet
      start = t
      next = t + 11 + Math.random() * 8
    }
    const age = reduced ? (input.held ? 0.66 : -1) : t - start
    let laugh = 0
    for (const beat of beats) {
      const d = age - beat
      laugh += exp(-((d / (d > 0 ? 0.19 : 0.109)) ** 2))
    }
    const greeting = smooth(age, -0.03, 0.32) * (1 - smooth(age, 1.18, 1.92))
    if (t > blinkAt + 0.22) blinkAt = t + 2.25 + Math.random() * 4.1
    const blink = reduced ? 0 : smooth(t, blinkAt, blinkAt + 0.075) * (1 - smooth(t, blinkAt + 0.095, blinkAt + 0.218))
    const x = reduced ? 0 : gazeX(input.x, dt)
    const y = reduced ? 0 : gazeY(input.y, dt)
    const turn = reduced ? 0 : yaw(input.turn, dt)
    const tilt = reduced ? 0 : pitch(input.tilt, dt)
    const bounce = reduced ? 0 : nod(laugh, dt)
    const breathe = reduced ? 0 : sin(t * 1.81) + sin(t * 2.34) * 0.19
    const shift = reduced ? 0 : sin(t * 1.13) + sin(t * 0.61) * 0.39
    const gesture = reduced ? greeting : wave(greeting, dt)
    const wavePhase = (age - 0.26) * 9.65 + sin(age * 3.7) * 0.38

    root.rotation.set(tilt, -0.105 + turn + 0.078 * x, 0)
    body.position.set(shift * 0.044, breathe * 0.012 + bounce * 0.066, 0)
    body.rotation.set(0.012 * breathe - bounce * 0.021, 0.023 * shift, -shift * 0.018 - gesture * 0.018)
    torso.scale.set(1 + 0.014 * breathe + 0.025 * bounce, 1 + 0.009 * breathe - 0.018 * bounce, 1 + 0.022 * breathe + 0.029 * bounce)
    head.rotation.set(0.012 + 0.113 * y + 0.028 * breathe - bounce * 0.103,
      0.21 * x + 0.052 * shift, 0.058 + 0.039 * shift - 0.037 * x - gesture * 0.052)
    head.position.y = 0.753 + breathe * 0.012 + laugh * 0.014
    cheeks.position.y = laugh * 0.018
    cheeks.scale.x = 1 + 0.012 * laugh
    mouth.scale.set(1 - 0.145 * laugh, 0.692 + 0.374 * laugh, 1)
    moustache.position.y = -0.244 + 0.032 * laugh
    moustache.scale.x = 1 + 0.034 * laugh
    for (const { iris, lid, crease, brow, side } of eyes) {
      const shut = Math.max(blink, laugh * (0.48 + 0.52 * greeting))
      lid.scale.y = Math.max(0.025, 1 - shut)
      lid.visible = shut < 0.858
      crease.visible = !lid.visible
      iris.rotation.set(0.217 * y - 0.038 * breathe, -side * 0.083 + x * 0.237 + shift * 0.037, 0)
      brow.position.y = 0.333 + laugh * 0.038 + 0.009 * breathe + side * shift * 0.012
      brow.rotation.z = side * (0.098 * laugh - 0.056) + x * 0.065
    }

    // Secondary joints trail the head and shoulders, with the longest lag
    // at the loose tip of the cap.
    const trail = reduced ? 0 : flutter(bounce + y * 0.32, dt)
    const fold = reduced ? 0 : sway(shift * 0.025 + bounce * 0.057 - x * 0.04 - turn * 0.11, dt)
    beard.rotation.x = (bounce - trail) * 0.104 + 0.022 * breathe
    beard.rotation.z = -fold * 0.6
    beard.position.y = -0.25 - 0.067 * laugh - 0.021 * trail
    cap.rotation.z = fold
    tip.rotation.z = reduced ? 0 : tassel(fold * 2.4 - bounce * 0.19 + turn * 0.26, dt)

    waving.shoulder.rotation.z = -0.045 - 0.176 * gesture + 0.035 * breathe
    waving.elbow.rotation.set(0.635 - gesture * 0.19, -0.12 * gesture,
      0.343 + 0.074 * shift + gesture * (0.136 + 0.142 * sin(wavePhase)), 'ZXY')
    waving.wrist.rotation.set(-0.196 + cos(wavePhase) * gesture * 0.069, 0.118 + 0.14 * gesture,
      -0.127 + gesture * (0.041 + 0.337 * sin(wavePhase - 0.71)))
    resting.shoulder.rotation.z = 0.041 * breathe + 0.092 * bounce
    resting.wrist.rotation.z = -0.213 + shift * 0.047
    return age
  }
}
