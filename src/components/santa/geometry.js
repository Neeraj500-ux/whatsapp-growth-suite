import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const tau = Math.PI * 2
const { sin, cos } = Math

export function joint(parent, x = 0, y = 0, z = 0) {
  const group = new THREE.Group()
  group.position.set(x, y, z)
  parent?.add(group)
  return group
}

export function randomSequence(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

// A repeatable, tileable micro-height map. Different bump scales give the
// fabric a short nap and the wool a deeper grain without fetching images.
function grain() {
  const random = randomSequence(518)
  const pixels = new Uint8Array(128 * 128 * 4)
  for (let i = 0; i < pixels.length; i += 4) {
    const fiber = 156 + random() * 99
    pixels.set([fiber, fiber, fiber, 255], i)
  }
  const texture = new THREE.DataTexture(pixels, 128, 128)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.repeat.set(3, 2)
  texture.needsUpdate = true
  return texture
}

function wardrobe() {
  const bumpMap = grain()
  const fabric = (roughness, options) =>
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness, ...options })
  return {
    cloth: new THREE.MeshPhysicalMaterial({
      vertexColors: true, roughness: 0.85, sheen: 0.62, sheenRoughness: 0.77,
      sheenColor: '#fd6480', map: bumpMap, bumpMap, bumpScale: 0.16,
    }),
    wool: fabric(0.91, { map: bumpMap, bumpMap, bumpScale: 0.36 }),
    skin: fabric(0.59, { emissive: '#8d321d', emissiveIntensity: 0.2 }),
    leather: fabric(0.39),
    gold: fabric(0.24, { metalness: 0.79 }),
    enamel: fabric(0.23),
    matte: fabric(0.8),
    light: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  }
}

// Closed cross sections with a shared normal across the UV seam.
export function rings(rows, sides, sample) {
  const vertices = [], uv = [], faces = []
  const stride = sides + 1
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= sides; i++) {
      const t = j / rows, u = i / sides
      vertices.push(...sample(t, u * tau, j))
      uv.push(u, t)
      if (i && j) {
        const k = j * stride + i
        faces.push(k - stride - 1, k - 1, k, k, k - stride, k - stride - 1)
      }
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  const normals = geometry.attributes.normal
  const n = new THREE.Vector3(), next = new THREE.Vector3()
  for (let j = 0; j <= rows; j++) {
    const a = j * stride, b = a + sides
    n.fromBufferAttribute(normals, a).add(next.fromBufferAttribute(normals, b)).normalize()
    normals.setXYZ(a, n.x, n.y, n.z)
    normals.setXYZ(b, n.x, n.y, n.z)
  }
  return geometry
}

// The fourth and fifth values of each knot are the width and depth radii.
// Transport each ellipse along the bend to sculpt curls, brows and folds.
export function sweep(knots, rows = 20, sides = 14, warp) {
  const path = new THREE.CatmullRomCurve3(knots.map(k => new THREE.Vector3(...k)), false, 'catmullrom')
  const radii = new THREE.CatmullRomCurve3(knots.map(k => new THREE.Vector3(k[3], k[4] ?? k[3], 0)), false, 'catmullrom')
  const frames = Array.from({ length: rows + 1 }, (_, j) => {
    const t = j / rows
    const direction = path.getTangent(t)
    const length = Math.hypot(direction.x, direction.y) || 1
    return { center: path.getPoint(t), rx: direction.y / length, ry: -direction.x / length, r: radii.getPoint(t) }
  })
  return rings(rows, sides, (t, angle, j) => {
    const { center, rx, ry, r } = frames[j]
    const s = warp ? warp(t, angle) : 1
    const w = cos(angle) * Math.max(0.0001, r.x) * s
    return [center.x + rx * w, center.y + ry * w, center.z + sin(angle) * Math.max(0.0001, r.y) * s]
  })
}

export function band(rx, rz, halfHeight, thickness, softness = 1, ripple = 0, segments = 64) {
  const rounded = v => Math.sign(v) * Math.abs(v) ** softness
  return rings(ripple ? 12 : 10, segments, (t, a) => {
    const roll = t * tau
    const puff = ripple * (sin(a * 17 + sin(roll)) + 0.69 * sin(a * 31 - roll) + 0.47 * sin(a * 13 + roll * 4))
    const w = thickness * rounded(cos(roll)) + puff
    return [(rx + w) * cos(a), (halfHeight + puff) * rounded(sin(roll)), (rz + w) * sin(a)]
  })
}

export function oval([x, y, z], [w, h, d], tilt = 0, detail = 20) {
  return new THREE.SphereGeometry(1, detail, Math.ceil(detail * 0.67))
    .scale(w, h, d).rotateZ(tilt).translate(x, y, z)
}

// Bake local contact occlusion and blush into linear vertex colors. Each
// moving joint then needs just one draw per material, even with many locks.
export function atelier() {
  const materials = wardrobe()
  const batches = new Map()
  function add(parent, type, tint, geometry, paint) {
    const position = geometry.attributes.position
    const colors = new Float32Array(position.count * 3)
    const base = new THREE.Color(tint), c = new THREE.Color()
    for (let i = 0; i < position.count; i++) {
      c.copy(base)
      paint?.(c, position.getX(i), position.getY(i), position.getZ(i), i)
      c.toArray(colors, i * 3)
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    if (!batches.has(parent)) batches.set(parent, new Map())
    const parts = batches.get(parent)
    if (!parts.has(type)) parts.set(type, [])
    parts.get(type).push(geometry)
  }
  function finish() {
    for (const [parent, parts] of batches) {
      for (const [type, pieces] of parts) {
        const geometry = pieces.length === 1 ? pieces[0] : mergeGeometries(pieces)
        const mesh = new THREE.Mesh(geometry, materials[type])
        mesh.castShadow = mesh.receiveShadow = type !== 'light'
        parent.add(mesh)
        if (pieces.length > 1) pieces.forEach(p => p.dispose())
      }
    }
    batches.clear()
  }
  return { add, finish }
}

export function release(root) {
  const resources = new Set()
  root.traverse(object => {
    if (object.geometry) resources.add(object.geometry)
    if (object.material) {
      resources.add(object.material)
      if (object.material.map) resources.add(object.material.map)
    }
    if (object.isInstancedMesh) resources.add(object)
  })
  resources.forEach(item => item.dispose())
}
