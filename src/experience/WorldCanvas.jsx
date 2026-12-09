import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CatmullRomCurve3, Color, MathUtils, Shape, Vector3 } from 'three'
import { pinTravel } from './stageLayout'

const TINTS = ['#70dbff', '#d7aaff', '#75f7d4']
const CHILD_X = [-1.84, 0, 1.84]
const CHILD_Y = -0.91
const { clamp, damp, lerp, smoothstep } = MathUtils

function useContextLifecycle(runtime, onFailure) {
  const { gl, invalidate } = useThree()
  useEffect(() => {
    const canvas = gl.domElement
    const onLost = (event) => {
      event.preventDefault()
      onFailure()
    }
    runtime.invalidate = invalidate
    canvas.addEventListener('webglcontextlost', onLost)
    return () => {
      canvas.removeEventListener('webglcontextlost', onLost)
      runtime.invalidate = null
    }
  }, [gl, invalidate, onFailure, runtime])
}

function Studio({ compact }) {
  return (
    <>
      <ambientLight color="#badfff" intensity={0.55} />
      <directionalLight color="#f0f7ff" position={[-3, 5, 4]} intensity={2.8} />
      <directionalLight color="#398eff" position={[1, -2, -3]} intensity={2.4} />
      {!compact && (
        <Environment resolution={32} frames={1} environmentIntensity={1.12}>
          <Lightformer intensity={3.5} color="#e3f5ff" position={[-3, 4, 4]} scale={[5, 2, 1]} target={[0, 0, 0]} />
          <Lightformer intensity={2.6} color="#70bdff" position={[4, 1, 2]} scale={[1.1, 6, 1]} target={[0, 0, 0]} />
        </Environment>
      )}
    </>
  )
}

function PlateMaterial({ compact, color, metalness = 0.3, roughness = 0.24, ...props }) {
  return compact
    ? <meshPhongMaterial color={color} shininess={42} specular="#78acc8" {...props} />
    : <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} {...props} />
}

function roundedPlate() {
  const shape = new Shape()
  const edge = 0.99
  const corner = 0.73
  shape.moveTo(-corner, -edge)
  shape.lineTo(corner, -edge)
  shape.quadraticCurveTo(edge, -edge, edge, -corner)
  shape.lineTo(edge, corner)
  shape.quadraticCurveTo(edge, edge, corner, edge)
  shape.lineTo(-corner, edge)
  shape.quadraticCurveTo(-edge, edge, -edge, corner)
  shape.lineTo(-edge, -corner)
  shape.quadraticCurveTo(-edge, -edge, -corner, -edge)
  return shape
}

function Core({ shell, leaves, compact }) {
  const plate = useMemo(roundedPlate, [])
  const plus = useMemo(() => {
    const shape = new Shape()
    const points = [
      [-0.14, -0.43], [0.14, -0.43], [0.14, -0.14], [0.43, -0.14],
      [0.43, 0.14], [0.14, 0.14], [0.14, 0.43], [-0.14, 0.43],
      [-0.14, 0.14], [-0.43, 0.14], [-0.43, -0.14], [-0.14, -0.14],
    ]
    shape.moveTo(...points[0])
    points.slice(1).forEach((point) => shape.lineTo(...point))
    shape.closePath()
    return shape
  }, [])
  const options = useMemo(() => ({
    depth: 0.12, bevelEnabled: true, bevelThickness: 0.048,
    bevelSize: 0.055, bevelSegments: 2, curveSegments: compact ? 6 : 10, steps: 1,
  }), [compact])

  return (
    <group ref={shell}>
      <group ref={(node) => { leaves.current[0] = node }}>
        <mesh>
          <extrudeGeometry args={[plate, options]} />
          <PlateMaterial compact={compact} color="#24588c" metalness={0.64} />
        </mesh>
      </group>
      <group ref={(node) => { leaves.current[1] = node }}>
        <mesh scale={[0.91, 0.91, 0.75]}>
          <extrudeGeometry args={[plate, options]} />
          <PlateMaterial compact={compact} color="#2a91c5" metalness={0.38} />
        </mesh>
      </group>
      <group ref={(node) => { leaves.current[2] = node }}>
        <mesh scale={[0.87, 0.87, 0.62]}>
          <extrudeGeometry args={[plate, options]} />
          <PlateMaterial compact={compact} color="#83d9fa" metalness={0.27} roughness={0.17} />
        </mesh>
        <mesh position={[0, 0, 0.085]} scale={[1, 1, 0.58]}>
          <extrudeGeometry args={[plus, options]} />
          <PlateMaterial compact={compact} color="#dbfaff" metalness={0.21} />
        </mesh>
        <mesh position={[0, 0, 0.11]} scale={[1.01, 1.01, 0.31]} renderOrder={3}>
          <extrudeGeometry args={[plate, options]} />
          <PlateMaterial compact={compact} color="#bce9ff" transparent opacity={0.22} depthWrite={false} />
        </mesh>
      </group>
    </group>
  )
}

function Platform({ stand, compact }) {
  return (
    <group ref={stand} visible={false} position={[0, -0.065, -0.1]}>
      <mesh scale={[0.87, 0.16, 0.62]}>
        <cylinderGeometry args={[1, 1.15, 1, 56]} />
        <PlateMaterial compact={compact} color="#153965" metalness={0.65} />
      </mesh>
      <mesh position={[0, 0.084, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.72, 1]}>
        <torusGeometry args={[0.82, 0.016, 7, 56]} />
        <meshBasicMaterial color="#9beaff" toneMapped={false} />
      </mesh>
    </group>
  )
}

function ChildShape({ index }) {
  if (index === 0) return <octahedronGeometry args={[0.34, 0]} />
  if (index === 1) return <sphereGeometry args={[0.31, 24, 16]} />
  return <torusKnotGeometry args={[0.24, 0.063, 56, 8, 2, 3]} />
}

function ApplicationNode({ index, nodeRef, compact }) {
  const tint = TINTS[index]
  return (
    <group ref={nodeRef} visible={false} position={[CHILD_X[index], CHILD_Y, 0.14]}>
      <mesh>
        <ChildShape index={index} />
        <PlateMaterial compact={compact} color={tint} metalness={0.28} />
      </mesh>
      <mesh rotation={[0.78, -0.37, 0.16]} scale={[1, 0.65, 1]}>
        <torusGeometry args={[0.45, 0.017, 7, 44]} />
        <meshBasicMaterial color={tint} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.34, -0.04]} scale={[0.41, 0.09, 0.29]}>
        <cylinderGeometry args={[1, 1.12, 1, 32]} />
        <PlateMaterial compact={compact} color="#163c66" metalness={0.46} roughness={0.29} />
      </mesh>
    </group>
  )
}

function Connection({ index, curve, tubeRef, beadRef }) {
  return (
    <group>
      <mesh ref={tubeRef} visible={false}>
        <tubeGeometry args={[curve, 38, 0.014, 6, false]} />
        <meshBasicMaterial color={TINTS[index]} transparent opacity={0.34} depthWrite={false} />
      </mesh>
      <mesh ref={beadRef} visible={false}>
        <sphereGeometry args={[0.035, 9, 7]} />
        <meshBasicMaterial color={TINTS[index]} toneMapped={false} />
      </mesh>
    </group>
  )
}

function World({ runtime, compact, onFailure, onDpr }) {
  const rig = useRef(null)
  const shell = useRef(null)
  const leaves = useRef([])
  const stand = useRef(null)
  const nodes = useRef([])
  const nodeEmphasis = useRef([1, 1, 1])
  const tubes = useRef([])
  const beads = useRef([])
  const slowFrames = useRef({ duration: 0, count: 0, lowered: false })
  const selectedColor = useMemo(() => new Color(), [])
  const targetColor = useMemo(() => new Color(), [])
  const time = useRef(0)
  const previous = useRef({ scroll: -1, selected: -1, settling: 0 })
  const curves = useMemo(() => CHILD_X.map((x) => new CatmullRomCurve3([
    new Vector3(0, 0.43, 0.08),
    new Vector3(x * 0.29, 0.01, -0.02),
    new Vector3(x * 0.72, -0.4, 0.02),
    new Vector3(x, CHILD_Y + 0.02, 0.14),
  ])), [])
  useContextLifecycle(runtime, onFailure)
  const { gl, scene, camera } = useThree()

  useEffect(() => {
    if (typeof window.requestIdleCallback !== 'function' || !gl.extensions.has('KHR_parallel_shader_compile')) return
    const request = window.requestIdleCallback(() => {
      if (runtime.active && !gl.getContext().isContextLost()) {
        // Prime the connection and node materials before their first reveal.
        void gl.compileAsync(scene, camera).catch(() => {})
      }
    })
    return () => window.cancelIdleCallback(request)
  }, [camera, compact, gl, runtime, scene])

  useFrame(({ camera, size, invalidate }, rawDelta) => {
    const layout = runtime.layout
    if (!runtime.active || !layout) return

    const scroll = window.scrollY
    const state = previous.current
    const delta = Math.min(rawDelta, 0.05)
    const inputChanged = scroll !== state.scroll || runtime.selected !== state.selected
    if (inputChanged) state.settling = 0.32
    else state.settling = Math.max(0, state.settling - delta)
    state.scroll = scroll
    state.selected = runtime.selected
    if (!compact || state.settling > 0) invalidate()

    time.current += delta
    const t = time.current
    const perf = slowFrames.current
    if (!compact && !perf.lowered && t > 2 && rawDelta < 0.18) {
      perf.duration += rawDelta
      perf.count++
      if (perf.duration > 2) {
        if (perf.duration / perf.count > 0.031) {
          perf.lowered = true
          onDpr(1)
        }
        perf.duration = 0
        perf.count = 0
      }
    }

    const heroRect = layout.hero
    const ecoRect = layout.ecosystem
    const viewportTop = clamp(scroll, layout.top, Math.max(layout.top, layout.bottom - size.height))
    const heroBlend = smoothstep(runtime.hero, 0.23, 0.87)
    const build = runtime.assembly
    const intro = runtime.intro
    const ecoY = ecoRect.top + pinTravel(scroll, layout.pin) - viewportTop + ecoRect.height * 0.59
    const heroX = heroRect.left + heroRect.width / 2
    const heroY = heroRect.top - viewportTop + heroRect.height * 0.49
    const destinationX = ecoRect.left + ecoRect.width / 2
    const focusY = lerp(heroY, ecoY, heroBlend)
    const focusX = lerp(heroX, destinationX, heroBlend)
    const visibleHeight = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * 8.7
    const units = visibleHeight / size.height

    camera.position.z = 8.7 + (1 - intro) * 0.45 - runtime.hero * (1 - build) * 0.48 + build * 0.25
    camera.position.x = damp(camera.position.x, runtime.pointerX * (compact ? 0.05 : 0.17), 4, delta)
    camera.lookAt(0, 0, 0)
    rig.current.visible = focusY > -size.height * 0.4 && focusY < size.height * 1.4
    rig.current.position.set((focusX - size.width / 2) * units, (size.height / 2 - focusY) * units, 0)
    const heroScale = Math.min(heroRect.width / 3.1, heroRect.height / 2.83)
    const ecoScale = Math.min(ecoRect.width / 5.18, ecoRect.height / 3.67)
    const spread = clamp((ecoRect.width / 3 - 9) / (ecoScale * 1.84), 0.88, 1.53)
    rig.current.scale.setScalar(lerp(heroScale, ecoScale, heroBlend) * units * lerp(0.83, 1, intro))
    rig.current.rotation.y = damp(rig.current.rotation.y, runtime.pointerX * 0.13 - heroBlend * (1 - build) * 0.2, 4, delta)
    rig.current.rotation.x = damp(rig.current.rotation.x, runtime.pointerY * 0.1 + heroBlend * 0.16, 4, delta)
    shell.current.position.y = heroBlend * 0.62 + Math.sin(t * 1.1) * 0.045 * (1 - heroBlend * 0.62)
    shell.current.scale.setScalar(lerp(1, 0.52, heroBlend))
    shell.current.rotation.set(-0.22 + heroBlend * 0.14, -0.35 + heroBlend * 0.42, -0.24 + heroBlend * 0.32)
    const opening = (1 - heroBlend) * intro
    leaves.current.forEach((leaf, index) => {
      if (!leaf) return
      const offset = index - 1
      leaf.position.set(offset * opening * 0.34, offset * opening * 0.29, offset * lerp(0.21, 0.39, opening))
      leaf.rotation.z = offset * opening * 0.2
    })
    stand.current.visible = heroBlend > 0.6
    stand.current.scale.setScalar(smoothstep(Math.max(build, heroBlend * 0.19), 0.105, 0.2))

    for (let index = 0; index < nodes.current.length; index++) {
      const node = nodes.current[index]
      const tube = tubes.current[index]
      const bead = beads.current[index]
      if (!node || !tube || !bead) continue
      const reveal = smoothstep(build, 0.29 + index * 0.15, 0.43 + index * 0.15)
      const branch = smoothstep(build, 0.14 + index * 0.08, 0.42 + index * 0.13)
      const active = index === runtime.selected
      node.visible = reveal > 0.001
      node.position.x = CHILD_X[index] * spread
      node.position.z = lerp(-0.8, 0.14, reveal)
      node.position.y = CHILD_Y + Math.sin(t * 1.3 + index) * 0.028 + (active ? 0.055 : 0)
      node.rotation.y = (compact ? 0 : t * (0.22 + index * 0.04)) + build * 0.78
      nodeEmphasis.current[index] = damp(nodeEmphasis.current[index], active ? 1.13 : 1, 8, delta)
      node.scale.setScalar(reveal * nodeEmphasis.current[index])
      tube.scale.x = spread
      tube.visible = branch > 0.001
      const range = Math.floor(tube.geometry.index.count * branch / 6) * 6
      tube.geometry.setDrawRange(0, range)
      selectedColor.set(TINTS[index])
      targetColor.copy(selectedColor).multiplyScalar(active ? 1 : 0.73)
      tube.material.color.lerp(targetColor, 0.14)
      tube.material.opacity = damp(tube.material.opacity, active ? 0.85 : 0.44, 7, delta)
      bead.visible = branch > 0.12
      const timePosition = compact ? build * 1.75 : t * (active ? 0.35 : 0.23)
      curves[index].getPointAt((timePosition + index / 3) % 1 * branch, bead.position)
      bead.position.x *= spread
      bead.scale.setScalar(active ? 1.23 : 0.78)
    }
  })

  return (
    <>
      <Studio compact={compact} />
      <group ref={rig}>
        <Core shell={shell} leaves={leaves} compact={compact} />
        <Platform stand={stand} compact={compact} />
        {curves.map((curve, index) => (
          <Connection key={index} index={index} curve={curve} tubeRef={(node) => { tubes.current[index] = node }} beadRef={(node) => { beads.current[index] = node }} />
        ))}
        {TINTS.map((tint, index) => (
          <ApplicationNode key={tint} index={index} compact={compact} nodeRef={(node) => { nodes.current[index] = node }} />
        ))}
      </group>
    </>
  )
}

export default function WorldCanvas({ runtime, onReady, onFailure }) {
  const [compact, setCompact] = useState(() => window.innerWidth < 850 || matchMedia('(pointer: coarse)').matches)
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio, compact ? 1 : 1.5))

  useEffect(() => {
    const query = matchMedia('(max-width: 849px), (pointer: coarse)')
    const update = () => setCompact(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return (
    <Canvas
      style={{ pointerEvents: 'none' }}
      camera={{ position: [0, 0, 8.7], fov: 38, near: 0.1, far: 40 }}
      gl={{ alpha: true, antialias: !compact, powerPreference: compact ? 'low-power' : 'high-performance' }}
      dpr={compact ? 1 : dpr}
      frameloop="demand"
      onCreated={() => onReady(true)}
    >
      <World runtime={runtime} compact={compact} onFailure={onFailure} onDpr={setDpr} />
    </Canvas>
  )
}
