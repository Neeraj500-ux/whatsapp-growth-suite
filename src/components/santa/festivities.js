import * as THREE from 'three'
import { joint, randomSequence } from './geometry.js'
import { beats } from './motion.js'

const { sin, cos, PI } = Math
const smooth = THREE.MathUtils.smoothstep

// Custom beveled lettering in scene units. No font request or text atlas.
function lettering() {
  const h = new THREE.Shape()
  h.moveTo(-0.447, -0.189)
  for (const [x, y] of [
    [-0.391, -0.189], [-0.391, -0.038], [-0.226, -0.038], [-0.226, -0.189],
    [-0.17, -0.189], [-0.17, 0.188], [-0.226, 0.188], [-0.226, 0.038],
    [-0.391, 0.038], [-0.391, 0.188], [-0.447, 0.188],
  ]) h.lineTo(x, y)
  h.closePath()
  const o = new THREE.Shape()
  o.absarc(0.048, -0.046, 0.146, 0, PI * 2)
  const hole = new THREE.Path()
  hole.absellipse(0.048, -0.046, 0.084, 0.096, 0, PI * 2, true)
  o.holes.push(hole)
  const stroke = new THREE.Shape()
  stroke.moveTo(0.316, -0.047)
  stroke.lineTo(0.29, 0.16)
  stroke.quadraticCurveTo(0.34, 0.205, 0.396, 0.16)
  stroke.lineTo(0.37, -0.047)
  stroke.closePath()
  const dot = new THREE.Shape()
  dot.absarc(0.343, -0.156, 0.042, 0, PI * 2)
  const shape = bevelSize => new THREE.ExtrudeGeometry([h, o, stroke, dot], {
    bevelSize, bevelThickness: 0.014, bevelSegments: 3, depth: 0.054, curveSegments: 12,
  })
  return [shape(0.05), shape(0.018).translate(0, 0, 0.033)]
}

function sparkGeometry() {
  const star = new THREE.Shape()
  star.moveTo(0, 1)
  for (const [x, y] of [[-0.8, 0], [0, -1], [0.8, 0], [0, 1]]) {
    star.quadraticCurveTo(0, 0, x, y)
  }
  return new THREE.ShapeGeometry(star, 7)
}

function particles(parent, geometry, count, color, opacity) {
  const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, toneMapped: false })
  const mesh = new THREE.InstancedMesh(geometry, material, count)
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  mesh.frustumCulled = false
  parent.add(mesh)
  return mesh
}

export function createFestivities() {
  const root = joint()
  const [edge, face] = lettering()
  const words = beats.map(() => {
    const group = joint(root)
    const ink = new THREE.MeshStandardMaterial({ color: '#d60820', roughness: 0.42, transparent: true })
    const border = new THREE.MeshStandardMaterial({ color: '#fff6dc', roughness: 0.57, transparent: true })
    const letters = new THREE.Mesh(face, ink)
    letters.renderOrder = 2
    group.add(new THREE.Mesh(edge, border), letters)
    return { group, ink, border }
  })
  const random = randomSequence(19)
  const flakes = particles(root, new THREE.CircleGeometry(1, 8), 35, '#fffaff', 0.83)
  const stars = particles(root, sparkGeometry(), 19, '#ffbb31', 0.97)
  const specs = Array.from({ length: flakes.count }, (_, i) => ({
    x: (i % 2 ? 1 : -1) * (1.28 + random() * 1.12), y: random(), z: random() * 1.9 - 1,
    speed: 0.042 + random() * 0.052, radius: 0.012 + random() * 0.024,
  }))
  const particle = new THREE.Object3D()
  let time = 0
  function update(age, delta, reduced) {
    if (!reduced) time += Math.min(delta, 0.07)
    flakes.visible = stars.visible = !reduced
    words.forEach(({ group, ink, border }, i) => {
      const phase = (age - beats[i] + 0.08) / 1.17
      group.visible = !reduced && phase > 0 && phase < 1
      if (!group.visible) return
      const lift = 1 - (1 - phase) ** 2
      const scale = (0.53 + 0.51 * smooth(phase, 0, 0.19) - 0.09 * phase)
      group.scale.setScalar(scale)
      group.position.set([-1.584, 1.737, 1.817][i] + (i ? 1 : -1) * 0.118 * lift,
        [1.322, 1.911, 0.095][i] + 0.54 * lift, 0.47 + phase * 0.17)
      group.rotation.set(0.024, (i ? -1 : 1) * 0.22 * (1 - phase), (i ? -1 : 1) * (0.245 - 0.132 * phase))
      ink.opacity = border.opacity = smooth(phase, 0, 0.12) * (1 - smooth(phase, 0.55, 1))
    })
    if (reduced) return
    specs.forEach(({ x, y, z, speed, radius }, i) => {
      const t = (y + time * speed) % 1
      particle.position.set(x + 0.096 * sin(6.28 * t + i), 2.74 - 5.29 * t, z)
      particle.rotation.z = 0
      particle.scale.setScalar(radius * Math.min(1, t * 9, (1 - t) * 9))
      particle.updateMatrix()
      flakes.setMatrixAt(i, particle.matrix)
    })
    for (let i = 0; i < stars.count; i++) {
      const ambient = i < 7
      const t = ambient ? (specs[i].y + time * 0.24) % 1 : (age - 0.135 * (i % 7)) / 1.18
      const u = THREE.MathUtils.clamp(t, 0, 1)
      const radius = (ambient ? 0.074 : 0.102) * sin(PI * u) ** 2
      const s = i % 2 ? 1 : -1
      particle.position.set(s * (1.48 + 0.615 * specs[i].y + (ambient ? 0 : 0.214 * u)),
        (ambient ? 0.3 : 1) * u + (i * 1.89) % 3.95 - 2.12, 1.28)
      particle.rotation.z = 1.84 * u + i
      particle.scale.setScalar(radius)
      particle.updateMatrix()
      stars.setMatrixAt(i, particle.matrix)
    }
    flakes.instanceMatrix.needsUpdate = stars.instanceMatrix.needsUpdate = true
  }
  return { root, update }
}
