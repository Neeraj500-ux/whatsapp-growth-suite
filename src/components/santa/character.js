import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { atelier, band, joint, oval, rings, sweep } from './geometry.js'
import { makeFace } from './face.js'

const { sin, cos, exp, PI } = Math
const red = '#cf0c26', white = '#fff8ee', leather = '#271f2d', gold = '#ffb534'

// The ridges follow each seam around the ellipse. A single continuous
// surface keeps the fleece soft and avoids dozens of intersecting tufts.
function trim(add, parent, x, y, z, rx, rz, height, depth, count) {
  const shade = (c, x, py) => c.multiplyScalar(1 + 0.24 * (py - y) / height)
  const fleece = band(rx, rz, height, depth, 0.806, height * 0.064, count * 4)
  add(parent, 'wool', white, fleece.translate(x, y, z), shade)
}

function hat(add, head) {
  const brim = joint(head, 0, 0.645)
  brim.rotation.z = -0.067
  trim(add, brim, 0, 0, 0, 0.904, 0.781, 0.199, 0.171, 32)
  const cap = joint(brim)
  add(cap, 'cloth', '#e0132e', sweep([
    [0, -0.072, 0, 0.909, 0.782], [0.014, 0.153, -0.006, 0.946, 0.799], [0.055, 0.372, -0.027, 0.862, 0.705],
    [0.25, 0.642, -0.036, 0.641, 0.54], [0.543, 0.779, -0.034, 0.43, 0.394],
    [0.892, 0.746, -0.031, 0.302, 0.307], [1.171, 0.579, -0.008, 0.212, 0.217],
    [1.32, 0.311, 0.048, 0.141, 0.153], [1.37, 0.063, 0.119, 0.057],
  ], 42, 56, (t, a) => {
    const fold = sin(a * 7 + sin(11 * t)) * 0.026 + 0.017 * cos(11 * a - t * 3)
    return 1 + fold - 0.028 * exp(-(((t - 0.205 + sin(a * 3) * 0.054) / 0.035) ** 2))
  }), (c, x, y) => c.multiplyScalar(0.69 + 0.31 * THREE.MathUtils.smoothstep(y, 0.09, 0.36)))
  const tip = joint(cap, 1.31, 0.317, 0.055)
  const pom = joint(tip, 0.055, -0.353, 0.112)
  add(pom, 'wool', white, rings(26, 42, (t, a) => {
    const b = (t - 0.5) * PI
    const r = 0.271 + cos(b) * (0.012 * sin(10 * a + b * 5) + 0.009 * sin(17 * a - b * 12) + 0.015 * cos(a * 4) * sin(b * 14))
    return [cos(a) * cos(b) * r, sin(b) * r, sin(a) * cos(b) * r]
  }))
  // A sprig of holly pinned to the fur.
  const pin = joint(brim, -0.651, 0.009, 0.773)
  pin.rotation.y = -0.48
  for (const angle of [-0.58, 0.68, 1.57]) {
    const leaf = rings(28, 12, (t, a) => {
      const w = sin(t * PI) * (0.109 + 0.018 * cos(t * 8 * PI))
      return [w * cos(a), t * 0.347, 0.043 * sin(PI * t) + w * sin(a) * 0.28]
    })
    add(pin, 'enamel', '#007657', leaf.rotateZ(angle), (c, x, y) => c.multiplyScalar(0.81 + y))
    add(pin, 'gold', '#c6b142', sweep([[0, 0, 0, 0.008], [0, 0.172, 0.074, 0.006], [0, 0.312, 0.03, 0]], 9, 6).rotateZ(angle))
  }
  for (const [x, y] of [[-0.1, 0.021], [0.042, 0.059], [-0.006, -0.083]]) {
    add(pin, 'enamel', '#df091f', oval([x, y, 0.091], [0.085, 0.085, 0.083], 0, 16))
  }
  return { cap, tip }
}

function belt(add, torso) {
  const beltY = -1.111
  const sash = joint(torso, 0, beltY)
  sash.rotation.x = 0.099
  add(sash, 'leather', leather, band(1.133, 0.895, 0.143, 0.053, 0.31, 0, 52))
  for (const y of [-0.11, 0.11]) {
    add(sash, 'leather', '#49353a', band(1.18, 0.941, 0.009, 0.009, 1, 0, 40).translate(0, y, 0))
  }
  // Bevel both edges of the buckle and leave the leather visible through it.
  const frame = new THREE.Shape()
  function roundedRect(path, w, h, r) {
    path.moveTo(-w + r, -h)
    path.lineTo(w - r, -h).quadraticCurveTo(w, -h, w, -h + r)
    path.lineTo(w, h - r).quadraticCurveTo(w, h, w - r, h)
    path.lineTo(-w + r, h).quadraticCurveTo(-w, h, -w, h - r)
    path.lineTo(-w, -h + r).quadraticCurveTo(-w, -h, -w + r, -h)
  }
  roundedRect(frame, 0.274, 0.193, 0.057)
  const hole = new THREE.Path()
  roundedRect(hole, 0.2, 0.121, 0.025)
  frame.holes.push(hole)
  const buckle = new THREE.ExtrudeGeometry(frame, {
    depth: 0.068, bevelThickness: 0.016, bevelSize: 0.016, bevelSegments: 3, curveSegments: 5,
  })
  add(sash, 'gold', gold, buckle.translate(0, 0, 0.934))
  add(sash, 'gold', gold, new RoundedBoxGeometry(0.224, 0.051, 0.041, 2, 0.018).translate(0.11, 0, 0.992))
  for (const s of [-1, 1]) {
    add(sash, 'enamel', gold, oval([s * 0.46, 0, 0.876], [0.034, 0.034, 0.023], 0, 14))
  }
}

function jacket(add, body) {
  const torso = joint(body)
  const profile = [
    [-1.722, 0.01, 0.01], [-1.683, 0.783, 0.633], [-1.555, 1.028, 0.798],
    [-1.368, 1.113, 0.882], [-1.179, 1.15, 0.908], [-0.918, 1.15, 0.926],
    [-0.616, 1.092, 0.879], [-0.161, 0.914, 0.71], [0.048, 0.693, 0.596], [0.132, 0.01, 0.01],
  ]
  const path = new THREE.CatmullRomCurve3(profile.map(([y, x, z]) => new THREE.Vector3(x, y, z)), false, 'catmullrom')
  add(torso, 'cloth', red, rings(35, 48, (t, a) => {
    const { x, y, z } = path.getPoint(t)
    const crease = 1 + 0.013 * sin(15 * a + y * 4) * THREE.MathUtils.smoothstep(y, -0.9, -0.26)
    return [x * cos(a) * crease, y, z * sin(a) * crease]
  }), (c, x, y, z) => {
    const beneathBeard = exp(-((x / 0.74) ** 2 + ((y + 0.196) / 0.464) ** 2))
    const beneathBelt = exp(-(((y + 1.106 + z * 0.1) / 0.179) ** 2))
    c.multiplyScalar(1 - 0.53 * beneathBeard - 0.43 * beneathBelt)
  })
  trim(add, torso, 0, -1.602, 0, 0.986, 0.754, 0.149, 0.127, 30)
  add(torso, 'wool', white, sweep([[0, -0.27, 0.711, 0.067, 0.048],
    [0, -0.677, 0.887, 0.078, 0.034], [0, -1.081, 0.92, 0.079, 0.04]]))
  for (const [y, z] of [[-0.642, 0.936], [-0.9, 0.972]]) {
    add(torso, 'gold', gold, oval([0, y, z], [0.079, 0.079, 0.057]))
  }
  belt(add, torso)
  return torso
}

function boot(add, root, side) {
  const leg = joint(root, side * 0.502, -1.735)
  leg.rotation.y = side * 0.254
  add(leg, 'cloth', '#ad0b20', oval([0, 0, 0], [0.326, 0.465, 0.388]))
  add(leg, 'leather', leather, oval([0, -0.344, 0], [0.328, 0.328, 0.389]))
  add(leg, 'leather', '#312839', band(0.294, 0.343, 0.086, 0.058, 0.4, 0, 32).translate(0, -0.19, 0))
  add(leg, 'leather', '#251e2a', oval([0, -0.446, 0.233], [0.403, 0.223, 0.534], 0, 32))
  const sole = (y, height, tint) => add(leg, 'leather', tint,
    band(0.21, 0.34, height, 0.209, 0.38, 0, 32).translate(0, y, 0.222))
  sole(-0.582, 0.059, '#180f1e')
  sole(-0.54, 0.021, '#693728')
  add(leg, 'gold', gold, oval([side * 0.213, -0.184, 0.318], [0.047, 0.047, 0.038], 0, 12))
}

function sleeve(add, body, side) {
  const up = side === -1
  const shoulder = joint(body, side * 0.731, -0.266, 0)
  const elbow = joint(shoulder, side * 0.575, up ? -0.41 : -0.498, 0.117)
  add(shoulder, 'cloth', red, sweep([
    [-side * 0.165, 0.132, -0.016, 0.038], [side * 0.09, 0.005, 0.021, 0.316],
    [side * 0.363, -0.218, 0.086, 0.31], [side * 0.559, elbow.position.y, 0.117, 0.26],
    [side * 0.61, elbow.position.y - 0.147, 0.117, 0.01],
  ]))
  const length = up ? 0.637 : 0.45
  add(elbow, 'cloth', '#dc1025', oval([0, length * 0.286, 0], [0.272, length * 0.45 + 0.113, 0.282]))
  trim(add, elbow, 0, length * 0.903, 0, 0.213, 0.226, 0.119, 0.086, 16)
  const wrist = joint(elbow, 0, length)
  add(wrist, 'leather', leather, oval([0, 0.203, 0], [0.235, 0.281, 0.162]))
  // Rounded padded fingers share a palm. The thumb faces the coat.
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.091
    const h = [0.131, 0.167, 0.181, 0.16][i]
    add(wrist, 'leather', '#302436', oval([x, 0.291 + h * 0.47, 0.002], [0.089, h, 0.106], -x * 0.46, 16))
  }
  add(wrist, 'leather', '#342537', oval([0.204, 0.215, 0.055], [0.095, 0.174, 0.113], -0.647, 18))
  if (!up) {
    elbow.rotation.set(0.69, 0.11, -2.89, 'ZXY')
    wrist.rotation.set(0.17, -0.32, -0.213)
  } else {
    elbow.rotation.order = 'ZXY'
  }
  return { shoulder, elbow, wrist }
}

export function createSanta() {
  const { add, finish } = atelier()
  const root = joint()
  const body = joint(root)
  const head = joint(body, 0, 0.753, 0.035)
  const face = makeFace(add, head)
  const hatParts = hat(add, head)
  const torso = jacket(add, body)
  for (const s of [-1, 1]) boot(add, root, s)
  const waving = sleeve(add, body, -1)
  const resting = sleeve(add, body, 1)
  finish()
  return { root, body, torso, head, ...face, ...hatParts, waving, resting }
}
