import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { renderBudget } from '../../utils/webgl'
import { createSoftPointsMaterial } from './softPoints'

function buildSphere(count, radius) {
  const points = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    const jitter = 1 + (Math.sin(i * 12.9898) * 43758.5453 - Math.floor(Math.sin(i * 12.9898) * 43758.5453) - 0.5) * 0.08
    points.push(new THREE.Vector3(Math.cos(theta) * r * radius * jitter, y * radius * jitter, Math.sin(theta) * r * radius * jitter))
  }
  const edges = []
  const seen = new Set()
  points.forEach((point, i) => {
    const nearest = points
      .map((other, j) => ({ j, d: point.distanceToSquared(other) }))
      .filter((entry) => entry.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
    nearest.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`
      if (seen.has(key)) return
      seen.add(key)
      edges.push([i, j])
    })
  })
  const positions = new Float32Array(points.length * 3)
  points.forEach((p, i) => p.toArray(positions, i * 3))
  const segments = new Float32Array(edges.length * 6)
  edges.forEach(([a, b], i) => {
    points[a].toArray(segments, i * 6)
    points[b].toArray(segments, i * 6 + 3)
  })
  return { points, edges, positions, segments }
}

function Rings({ radius }) {
  const geometries = useMemo(() => {
    return [1.18, 1.34].map((scale) => {
      const curve = new THREE.EllipseCurve(0, 0, radius * scale, radius * scale, 0, Math.PI * 2)
      return new THREE.BufferGeometry().setFromPoints(curve.getPoints(160).map((p) => new THREE.Vector3(p.x, p.y, 0)))
    })
  }, [radius])
  useEffect(() => () => geometries.forEach((g) => g.dispose()), [geometries])
  return (
    <group rotation={[1.2, 0.2, 0.3]}>
      {geometries.map((geometry, index) => (
        <lineLoop key={index} geometry={geometry} rotation={[0, index * 0.5, index * 0.9]}>
          <lineBasicMaterial color={index ? '#16b9e2' : '#0a54ab'} transparent opacity={index ? 0.22 : 0.16} />
        </lineLoop>
      ))}
    </group>
  )
}

function Network({ count, radius, animate }) {
  const group = useRef(null)
  const gl = useThree((state) => state.gl)
  const data = useMemo(() => buildSphere(count, radius), [count, radius])
  const nodeMaterial = useMemo(() => createSoftPointsMaterial({ color: '#0b84df', size: 7, opacity: 0.9 }), [])
  const pulseMaterial = useMemo(() => createSoftPointsMaterial({ color: '#16b9e2', size: 15, opacity: 1, depthFade: true }), [])
  const pulseCount = Math.min(18, data.edges.length)
  const pulses = useMemo(
    () =>
      Array.from({ length: pulseCount }, (_, i) => ({
        edge: (i * 37) % data.edges.length,
        t: (i * 0.17) % 1,
        speed: 0.25 + ((i * 7) % 5) * 0.07,
      })),
    [pulseCount, data.edges.length],
  )
  const pulsePositions = useMemo(() => new Float32Array(pulseCount * 3), [pulseCount])
  const pulseGeometry = useRef(null)
  const scratch = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    const ratio = gl.getPixelRatio()
    nodeMaterial.uniforms.uPixelRatio.value = ratio
    pulseMaterial.uniforms.uPixelRatio.value = ratio
  }, [gl, nodeMaterial, pulseMaterial])

  useEffect(
    () => () => {
      nodeMaterial.dispose()
      pulseMaterial.dispose()
    },
    [nodeMaterial, pulseMaterial],
  )

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    if (group.current && animate) group.current.rotation.y += dt * 0.06
    pulses.forEach((pulse, i) => {
      if (animate) pulse.t += dt * pulse.speed
      if (pulse.t > 1) {
        pulse.t = 0
        const [, end] = data.edges[pulse.edge]
        const next = data.edges.findIndex(([a, b], index) => index !== pulse.edge && (a === end || b === end))
        pulse.edge = next >= 0 && (i + Math.floor(pulse.speed * 100)) % 4 ? next : (pulse.edge * 13 + 7) % data.edges.length
      }
      const [a, b] = data.edges[pulse.edge]
      scratch.copy(data.points[a]).lerp(data.points[b], pulse.t)
      scratch.toArray(pulsePositions, i * 3)
    })
    if (pulseGeometry.current) pulseGeometry.current.attributes.position.needsUpdate = true
  })

  return (
    <group ref={group} rotation={[0.38, 0, 0.12]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.segments, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#0a54ab" transparent opacity={0.13} depthWrite={false} />
      </lineSegments>
      <points material={nodeMaterial}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
        </bufferGeometry>
      </points>
      <points material={pulseMaterial}>
        <bufferGeometry ref={pulseGeometry}>
          <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
        </bufferGeometry>
      </points>
      <Rings radius={radius} />
    </group>
  )
}

export default function HeroNetwork({ active, reduced }) {
  const budget = useMemo(() => renderBudget(), [])
  const count = budget.tier === 'low' ? 150 : 260
  return (
    <Canvas
      dpr={budget.dpr}
      frameloop={active && !reduced ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      camera={{ position: [0, 0, 9.5], fov: 38 }}
      style={{ pointerEvents: 'none' }}
    >
      <Network count={count} radius={3.1} animate={!reduced} />
    </Canvas>
  )
}
