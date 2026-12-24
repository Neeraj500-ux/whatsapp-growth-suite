import * as THREE from 'three'
import { joint, oval, rings, sweep } from './geometry.js'

const { sin, cos, abs, exp } = Math
const ivory = '#fff8ed'
const blush = new THREE.Color('#ff514e')
const warm = new THREE.Color('#ff8861')
const cream = new THREE.Color('#fff6e0')
const lock = points => sweep(points, 18, 14, (t, a) => 1 + 0.042 * sin(6 * a + t * 4) + 0.015 * sin(11 * a - t * 3))

function complexion(add, head) {
  // Displace the face itself at the cheekbones so the blush blends into
  // the temples. The warm terminator and ear tint simulate scattered light.
  const cheeks = joint(head)
  add(head, 'wool', ivory, oval([0, 0.026, -0.339], [1.022, 0.823, 0.629], 0, 30))
  for (const side of [-1, 1]) {
    add(head, 'wool', ivory, oval([side * 0.77, -0.181, -0.389], [0.298, 0.522, 0.437], -side * 0.12))
  }
  const apples = (x, y) => exp(-(((abs(x) - 0.555) / 0.29) ** 2 + ((y + 0.132) / 0.198) ** 2))
  const skin = oval([0, 0, 0], [0.995, 0.884, 0.854], 0, 56)
  const pos = skin.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
    if (z > 0) pos.setZ(i, z + 0.145 * apples(x, y) * z)
  }
  skin.computeVertexNormals()
  add(cheeks, 'skin', '#ffba87', skin, (c, x, y, z) => {
    c.lerp(warm, 0.5 * (1 - Math.max(z, 0)))
    c.lerp(blush, 0.97 * apples(x, y))
    const sockets = exp(-(((abs(x) - 0.37) / 0.215) ** 2 + ((y - 0.093) / 0.228) ** 2))
    c.multiplyScalar(1 - 0.34 * sockets - 0.5 * THREE.MathUtils.smoothstep(y, 0.31, 0.59))
  })
  for (const s of [-1, 1]) {
    add(head, 'skin', '#ff9872', oval([s * 0.969, -0.073, 0.016], [0.187, 0.228, 0.154], -s * 0.25))
    add(head, 'skin', '#db5c45', oval([s * 1.027, -0.073, 0.132], [0.082, 0.133, 0.042], -s * 0.25))
  }
  add(head, 'skin', '#ff8865', oval([0, -0.154, 0.958], [0.224, 0.178, 0.19], 0, 40),
    (c, x, y, z) => c.lerp(blush, Math.max(0, (z - 0.93) * 2.3)).lerp(cream, Math.max(0, (y + 0.1) * 2)))
  return cheeks
}

function eye(add, head, s) {
  const socket = joint(head, s * 0.357, 0.068, 0.808)
  socket.rotation.y = s * 0.288
  const lid = joint(socket)
  add(lid, 'enamel', '#fff1d9', oval([0, 0, 0], [0.164, 0.184, 0.105]))
  add(lid, 'matte', '#57241c', sweep([
    [-0.166, -0.011, 0.011, 0], [-0.119, 0.125, 0.022, 0.014],
    [0, 0.178, 0.023, 0.021], [0.12, 0.125, 0.022, 0.014], [0.166, -0.017, 0.011, 0],
  ], 20, 8))
  const iris = joint(lid)
  add(iris, 'enamel', '#281018', oval([0, 0, 0.031], [0.137, 0.161, 0.089]))
  add(iris, 'enamel', '#a95821', oval([0, -0.006, 0.043], [0.121, 0.146, 0.085]),
    (c, x, y) => c.multiplyScalar(0.63 - y * 4.2))
  add(iris, 'enamel', '#140c19', oval([0, 0.008, 0.057], [0.104, 0.121, 0.08]))
  add(iris, 'light', '#ffffff', oval([-0.042, 0.061, 0.119], [0.04, 0.043, 0.021], 0, 14))
  add(iris, 'light', '#ffedcf', oval([0.053, -0.052, 0.116], [0.017, 0.018, 0.014], 0, 12))
  const crease = joint(socket, 0, -0.01, 0.063)
  add(crease, 'matte', '#502125', sweep([
    [-0.168, -0.03, -0.062, 0], [-0.088, 0.018, 0, 0.021], [0, 0.031, 0.026, 0.026],
    [0.09, 0.018, 0, 0.021], [0.169, -0.03, -0.062, 0],
  ], 14, 8))
  const brow = joint(head, s * 0.38, 0.353, 0.772)
  add(brow, 'wool', ivory, lock([
    [-s * 0.209, -0.043, 0.056, 0], [-s * 0.131, 0.014, 0.054, 0.082, 0.069],
    [s * 0.016, 0.042, 0.021, 0.077, 0.081], [s * 0.165, 0.004, -0.033, 0.052],
    [s * 0.245, -0.084, -0.074, 0],
  ]))
  return { iris, lid, crease, brow, side: s }
}

function smile(add, head) {
  const mouth = joint(head, 0, -0.327, 0.933)
  // Curved lips share a common edge at the corners. Scaling around the top
  // of the smile keeps the teeth under the moustache as the jaw drops.
  // Follow the ellipsoid across the teeth and tongue boundaries. Sampling
  // those seams explicitly keeps them crisp even at a three-quarter angle.
  const lip = rings(38, 22, (t, a) => {
    const x = 2 * t - 1
    const f = Math.max(0.001, 1 - x * x)
    const corner = 0.063 * x ** 4
    const top = corner + 0.017 * f, bottom = corner - 0.36 * f ** 0.67
    const tooth = 0.781 + 0.068 * x * x
    const tongue = Math.max(0.001, 0.356 - 1.346 * x * x)
    const stops = [0, tongue * 0.51, tongue * 0.9, tongue, tongue + 0.018,
      0.36 + tongue * 0.368, tooth - 0.14, tooth - 0.016, tooth, tooth + 0.106, 0.97, 1]
    const k = Math.round(a * 11 / Math.PI)
    const h = stops[k <= 11 ? k : 22 - k]
    const z = Math.sqrt(h * (1 - h) * f) * (k <= 11 ? 0.156 : -0.156)
    return [x * 0.344, bottom + (top - bottom) * h, z - x * x * 0.055]
  })
  const tooth = new THREE.Color('#fff7e5'), tongue = new THREE.Color('#ff6679')
  add(mouth, 'matte', '#510e21', lip, (c, x, y, z, i) => {
    const sample = i % 23
    c.multiplyScalar(0.48 - 2.4 * y)
    if (sample >= 8 && sample <= 14) c.copy(tooth)
    if (sample <= 3 || sample >= 19) c.lerp(tongue, 1 - THREE.MathUtils.smoothstep(Math.abs(x), 0.129, 0.178))
  })
  return mouth
}

function whiskers(add, head) {
  const beard = joint(head, 0, -0.25, 0.26)
  const moustache = joint(head, 0, -0.244, 0.984)
  const shadows = (c, x, y, z) => c.multiplyScalar(0.45 + 0.62 * z - 0.19 * sin(4 * y + 1))
  add(beard, 'wool', '#f5eff1', oval([0, -0.283, 0.09], [0.973, 0.656, 0.619], 0, 34), shadows)
  for (const s of [-1, 1]) {
    // Sideburns and overlapping, inward-swept locks form the silhouette.
    const curl = (points, color = ivory) => add(beard, 'wool', color,
      lock(points.map(([x, ...rest]) => [x * s, ...rest])), shadows)
    curl([[0.782, 0.967, -0.22, 0], [0.917, 0.516, -0.137, 0.15, 0.368],
      [0.914, 0.187, 0.045, 0.122, 0.237], [0.82, -0.04, 0.17, 0]])
    curl([[0.81, 0.31, 0.04, 0], [0.9, 0.011, 0.072, 0.177, 0.26],
      [0.96, -0.204, 0.041, 0.144, 0.24], [1.11, -0.216, 0.032, 0]], '#fff5e8')
    curl([[0.878, 0.254, 0.116, 0], [0.813, -0.072, 0.222, 0.213, 0.264],
      [0.818, -0.347, 0.216, 0.208, 0.243], [0.668, -0.583, 0.268, 0.162],
      [0.574, -0.715, 0.275, 0.088], [0.58, -0.795, 0.28, 0]])
    curl([[0.773, 0.035, 0.233, 0], [0.631, -0.256, 0.381, 0.215, 0.257],
      [0.622, -0.513, 0.427, 0.218], [0.432, -0.737, 0.447, 0.172],
      [0.343, -0.869, 0.452, 0.093], [0.266, -0.889, 0.461, 0]], '#fffafa')
    curl([[0.531, -0.092, 0.41, 0], [0.398, -0.307, 0.524, 0.21, 0.219],
      [0.43, -0.533, 0.543, 0.196], [0.252, -0.782, 0.552, 0.17],
      [0.229, -0.89, 0.553, 0.087], [0.234, -0.952, 0.554, 0]])
    curl([[0.032, -0.36, 0.464, 0], [0.15, -0.544, 0.565, 0.191],
      [0.151, -0.799, 0.543, 0.179], [0.018, -1.005, 0.481, 0]])
    add(moustache, 'wool', '#fff9eb', lock([
      [0, -0.043, 0, 0.031], [s * 0.149, -0.018, 0.023, 0.114, 0.105],
      [s * 0.373, -0.084, 0.006, 0.119, 0.138], [s * 0.568, -0.066, -0.048, 0.09, 0.101],
      [s * 0.731, 0.052, -0.144, 0],
    ]), (c, x, y) => c.multiplyScalar(1.07 + y * 0.69))
  }
  add(beard, 'wool', ivory, lock([[0, -0.289, 0.48, 0], [-0.031, -0.579, 0.644, 0.247, 0.157],
    [0.026, -0.859, 0.615, 0.195, 0.167], [-0.03, -1.03, 0.537, 0.103],
    [-0.163, -1.074, 0.482, 0]]), shadows)
  return { beard, moustache }
}

export function makeFace(add, head) {
  return {
    cheeks: complexion(add, head),
    eyes: [-1, 1].map(s => eye(add, head, s)),
    mouth: smile(add, head),
    ...whiskers(add, head),
  }
}
