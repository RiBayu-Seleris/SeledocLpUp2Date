import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { PRODUCTS } from '../../data/ecosystem'
import { renderBudget } from '../../utils/webgl'
import { createSoftPointsMaterial } from './softPoints'

const KEYS = ['selica', 'selora', 'selfit', 'seledoc']
const RING = 2.4

const polar = (deg, r = RING, y = 0) => {
  const rad = (deg * Math.PI) / 180
  return [Math.cos(rad) * r, y, Math.sin(rad) * r]
}

const FRAMES = {
  selica: [[-3.1, 0, 0.7], polar(180), polar(210), polar(210)],
  selora: [[-1.05, 0, -0.6], polar(270), polar(330), polar(330)],
  selfit: [[1.05, 0, 0.6], polar(90), polar(90), polar(90)],
  seledoc: [[3.1, 0, -0.7], polar(0), [0, 0.15, 0], [0, 0.15, 0]],
}

const SCALES = { seledoc: [1, 1, 1.55, 1.6] }

const smooth = (t) => t * t * (3 - 2 * t)
const ramp = (value, from, to) => smooth(THREE.MathUtils.clamp((value - from) / (to - from), 0, 1))

function settle(step) {
  const i = Math.floor(step)
  const f = step - i
  return i + smooth(THREE.MathUtils.clamp((f - 0.22) / 0.56, 0, 1))
}

function sampleFrames(frames, rawStep, target) {
  const step = settle(rawStep)
  const i = Math.min(Math.floor(step), frames.length - 2)
  const t = smooth(THREE.MathUtils.clamp(step - i, 0, 1))
  const a = frames[i]
  const b = frames[i + 1]
  if (Array.isArray(a)) return target.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t)
  return a + (b - a) * t
}

function glowTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.45)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function createOrbMaterial(color, rim) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uRim: { value: new THREE.Color(rim) },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform vec3 uRim;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float facing = max(dot(vNormal, vView), 0.0);
        float fres = pow(1.0 - facing, 2.2);
        float light = 0.72 + 0.28 * vNormal.y;
        vec3 col = mix(uColor * light, uRim, fres * 0.85);
        col += vec3(1.0) * pow(max(dot(vNormal, normalize(vec3(-0.4, 0.8, 0.6))), 0.0), 24.0) * 0.55;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `,
  })
}

function Node({ product, step, labels, glow, positions }) {
  const group = useRef(null)
  const labelRef = useRef(null)
  const world = useMemo(() => new THREE.Vector3(), [])
  const item = PRODUCTS[product]
  const material = useMemo(() => createOrbMaterial(item.color, item.glow), [item.color, item.glow])
  const label = labels[product]
  const scratch = useMemo(() => new THREE.Vector3(), [])
  const isCore = product === 'seledoc'
  const labelHeight = isCore ? 0.32 : 0.34
  const labelWidth = labelHeight * item.textureRatio

  useEffect(() => () => material.dispose(), [material])

  useFrame((state) => {
    const s = step.current
    sampleFrames(FRAMES[product], s, scratch)
    const bob = Math.sin(state.clock.elapsedTime * 0.8 + KEYS.indexOf(product) * 1.7) * 0.06
    scratch.y += bob
    positions[product].copy(scratch)
    if (!group.current) return
    group.current.position.copy(scratch)
    const scale = SCALES[product] ? sampleFrames(SCALES[product], s) : 1
    group.current.scale.setScalar(scale)
    if (!labelRef.current) return
    if (isCore) {
      labelRef.current.scale.set(labelWidth / scale, labelHeight / scale, 1)
      labelRef.current.position.y = 0.42 + 0.3 / scale
      return
    }
    group.current.getWorldPosition(world)
    const below = THREE.MathUtils.clamp((world.z + 0.35) / 0.7, 0, 1)
    const settled = below < 0.5 ? 0 : 1
    labelRef.current.position.y = 0.6 - settled * 1.22
    labelRef.current.material.opacity = smooth(Math.abs(2 * below - 1))
  })

  return (
    <group ref={group}>
      <sprite scale={[1.5, 1.5, 1]} renderOrder={0}>
        <spriteMaterial map={glow} color={item.glow} transparent opacity={0.55} depthWrite={false} />
      </sprite>
      <mesh material={material} renderOrder={1}>
        <sphereGeometry args={[0.3, 48, 48]} />
      </mesh>
      <sprite ref={labelRef} position={[0, isCore ? 0.62 : 0.6, 0]} scale={[labelWidth, labelHeight, 1]} renderOrder={3}>
        <spriteMaterial map={label} transparent depthWrite={false} depthTest={false} />
      </sprite>
    </group>
  )
}

function CoreHalo({ step }) {
  const group = useRef(null)
  const materials = useRef([])
  useFrame((_, delta) => {
    if (!group.current) return
    const visible = ramp(step.current, 1.5, 2.3)
    group.current.visible = visible > 0.01
    group.current.rotation.y += Math.min(delta, 0.05) * 0.4
    group.current.position.y = 0.15
    materials.current.forEach((material, i) => {
      if (material) material.opacity = visible * (i ? 0.35 : 0.55)
    })
    group.current.scale.setScalar(0.85 + visible * 0.15)
  })
  return (
    <group ref={group}>
      {[0.78, 1.05].map((radius, i) => (
        <mesh key={radius} rotation={[Math.PI / 2 + (i ? 0.35 : -0.2), i ? 0.3 : 0, 0]}>
          <torusGeometry args={[radius, 0.008, 8, 128]} />
          <meshBasicMaterial
            ref={(m) => {
              materials.current[i] = m
            }}
            color={i ? '#16b9e2' : '#0a54ab'}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function Ring({ step }) {
  const material = useRef(null)
  const geometry = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, RING, RING, 0, Math.PI * 2)
    return new THREE.BufferGeometry().setFromPoints(curve.getPoints(180).map((p) => new THREE.Vector3(p.x, 0, p.y)))
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  useFrame(() => {
    if (material.current) material.current.opacity = ramp(step.current, 0.35, 1) * 0.45
  })
  return (
    <lineLoop geometry={geometry}>
      <lineBasicMaterial ref={material} color="#0b84df" transparent opacity={0} depthWrite={false} />
    </lineLoop>
  )
}

function Spokes({ step, positions }) {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3 * 2 * 3), 3))
    return g
  }, [])
  const material = useRef(null)
  const a = useMemo(() => new THREE.Vector3(), [])
  const b = useMemo(() => new THREE.Vector3(), [])
  useEffect(() => () => geometry.dispose(), [geometry])
  useFrame(() => {
    const reveal = ramp(step.current, 1.55, 2.25)
    const attr = geometry.attributes.position
    ;['selica', 'selora', 'selfit'].forEach((key, i) => {
      a.copy(positions.seledoc)
      b.copy(positions[key])
      b.lerpVectors(a, b, reveal)
      attr.setXYZ(i * 2, a.x, a.y, a.z)
      attr.setXYZ(i * 2 + 1, b.x, b.y, b.z)
    })
    attr.needsUpdate = true
    if (material.current) material.current.opacity = Math.min(1, reveal * 1.4) * 0.55
  })
  return (
    <lineSegments geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial ref={material} color="#0a54ab" transparent opacity={0} depthWrite={false} />
    </lineSegments>
  )
}

function Flows({ step, positions, animate }) {
  const perSpoke = 4
  const onRing = 14
  const count = perSpoke * 3 + onRing
  const gl = useThree((state) => state.gl)
  const material = useMemo(() => createSoftPointsMaterial({ color: '#16b9e2', size: 12, opacity: 0, depthFade: false }), [])
  const buffer = useMemo(() => new Float32Array(count * 3), [count])
  const geometry = useRef(null)
  const time = useRef(0)
  const v = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    material.uniforms.uPixelRatio.value = gl.getPixelRatio()
    return () => material.dispose()
  }, [gl, material])

  useFrame((_, delta) => {
    const visible = ramp(step.current, 2.3, 2.95)
    material.uniforms.uOpacity.value = visible
    if (visible <= 0.001) return
    if (animate) time.current += Math.min(delta, 0.05)
    const t = time.current
    let index = 0
    ;['selica', 'selora', 'selfit'].forEach((key, k) => {
      for (let i = 0; i < perSpoke; i += 1) {
        const p = (t * 0.32 + i / perSpoke + k * 0.13) % 1
        v.lerpVectors(positions[key], positions.seledoc, p)
        v.toArray(buffer, index * 3)
        index += 1
      }
    })
    for (let i = 0; i < onRing; i += 1) {
      const angle = (i / onRing) * Math.PI * 2 + t * 0.25
      buffer[index * 3] = Math.cos(angle) * RING
      buffer[index * 3 + 1] = 0
      buffer[index * 3 + 2] = Math.sin(angle) * RING
      index += 1
    }
    if (geometry.current) geometry.current.attributes.position.needsUpdate = true
  })

  return (
    <points material={material} frustumCulled={false}>
      <bufferGeometry ref={geometry}>
        <bufferAttribute attach="attributes-position" args={[buffer, 3]} />
      </bufferGeometry>
    </points>
  )
}

function Rig({ step }) {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  useFrame(() => {
    const s = step.current
    const aspect = size.width / Math.max(size.height, 1)
    const fit = Math.max(1, 1.3 / aspect)
    const distance = (9.2 - ramp(s, 1, 2) * 1.1 - ramp(s, 2, 3) * 0.8) * fit
    const height = 2.3 + ramp(s, 0.4, 2) * 1.2
    camera.position.set(0, height, distance)
    camera.lookAt(0, -0.1, 0)
  })
  return null
}

function System({ step, animate }) {
  const urls = KEYS.map((key) => `${import.meta.env.BASE_URL}${PRODUCTS[key].texture}`)
  const textures = useLoader(THREE.TextureLoader, urls)
  const labels = useMemo(() => {
    const map = {}
    KEYS.forEach((key, i) => {
      const texture = textures[i]
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = 4
      map[key] = texture
    })
    return map
  }, [textures])
  const glow = useMemo(() => glowTexture(), [])
  const positions = useMemo(() => Object.fromEntries(KEYS.map((key) => [key, new THREE.Vector3()])), [])
  const spin = useRef(null)
  const yaw = useRef(0)

  useEffect(() => () => glow.dispose(), [glow])

  useFrame((_, delta) => {
    if (!spin.current) return
    const amount = ramp(step.current, 2.4, 3)
    if (animate) yaw.current += Math.min(delta, 0.05) * 0.16 * amount
    spin.current.rotation.y = yaw.current
  })

  return (
    <group ref={spin}>
      {KEYS.map((key) => (
        <Node key={key} product={key} step={step} labels={labels} glow={glow} positions={positions} />
      ))}
      <Ring step={step} />
      <Spokes step={step} positions={positions} />
      <Flows step={step} positions={positions} animate={animate} />
      <CoreHalo step={step} />
    </group>
  )
}

function Driver({ target, step, reduced }) {
  useFrame((_, delta) => {
    const goal = target.current
    step.current = reduced ? goal : THREE.MathUtils.damp(step.current, goal, 3.2, Math.min(delta, 0.05))
  })
  return null
}

export default function ConnectScene({ target, active, reduced }) {
  const budget = useMemo(() => renderBudget(), [])
  const step = useRef(target.current)
  return (
    <Canvas
      dpr={budget.dpr}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      camera={{ position: [0, 2.4, 9.4], fov: 38, near: 0.1, far: 60 }}
      style={{ pointerEvents: 'none' }}
    >
      <Driver target={target} step={step} reduced={reduced} />
      <Rig step={step} />
      <System step={step} animate={!reduced} />
    </Canvas>
  )
}
