import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'

function Network() {
  const globe = useRef(null)
  const points = useMemo(() => {
    const count = 144
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    const vertices = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const y = 1 - (2 * index + 1) / count
      const radius = Math.sqrt(1 - y * y)
      const angle = index * goldenAngle
      vertices.set([Math.cos(angle) * radius, y, Math.sin(angle) * radius], index * 3)
    }
    const edges = []
    for (let a = 0; a < count; a += 1) {
      const start = a * 3
      for (let b = a + 1; b < count; b += 1) {
        const end = b * 3
        const distance = (vertices[start] - vertices[end]) ** 2
          + (vertices[start + 1] - vertices[end + 1]) ** 2
          + (vertices[start + 2] - vertices[end + 2]) ** 2
        if (distance < 0.125) edges.push(...vertices.subarray(start, start + 3), ...vertices.subarray(end, end + 3))
      }
    }
    return { vertices, edges: new Float32Array(edges) }
  }, [])

  useFrame((_, delta) => { globe.current.rotation.y += Math.min(delta, 0.05) * 0.17 })

  return (
    <group ref={globe} rotation={[0.3, -0.3, -0.22]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points.edges, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#369fe8" transparent opacity={0.42} depthWrite={false} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points.vertices, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#80dcff" size={0.013} transparent opacity={0.8} />
      </points>
    </group>
  )
}

export default function HeroNetwork({ visible, onLoss }) {
  const frame = useRef(null)
  const reportLoss = useRef(onLoss)
  reportLoss.current = onLoss

  useEffect(() => {
    const element = frame.current
    const lose = (event) => {
      event.preventDefault()
      reportLoss.current()
    }
    element.addEventListener('webglcontextlost', lose, true)
    return () => element.removeEventListener('webglcontextlost', lose, true)
  }, [])

  return (
    <div className="hero-network" ref={frame}>
      <Canvas
        camera={{ position: [0, 0, 3.7], fov: 39 }}
        dpr={[1, 1.25]}
        frameloop={visible ? 'always' : 'never'}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
      >
        <Network />
      </Canvas>
    </div>
  )
}
