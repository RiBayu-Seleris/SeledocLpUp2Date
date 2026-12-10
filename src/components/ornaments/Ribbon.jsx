import { useCanvasLoop } from '../../hooks/useCanvasLoop'

const SAMPLES = 92
const SEGMENTS = [
  [[-80, 430], [220, 80], [390, 620], [740, 300]],
  [[740, 300], [1090, -20], [1200, 40], [1520, 220]],
]
const TONES = {
  sky: { line: ['22,185,226', '58,150,232', '10,84,171'], fill: ['199,232,252', '120,184,237', '216,232,255'], alpha: 0.42 },
  light: { line: ['143,214,242', '255,255,255', '143,214,242'], fill: ['143,214,242', '255,255,255', '143,214,242'], alpha: 0.34 },
}

function bezier([a, b, c, d], t) {
  const s = 1 - t
  const at = (i) => s * s * s * a[i] + 3 * s * s * t * b[i] + 3 * s * t * t * c[i] + t * t * t * d[i]
  return [at(0), at(1)]
}

const LIFT = 70
const CENTER = Array.from({ length: SAMPLES + 1 }, (_, index) => {
  const u = index / SAMPLES
  const part = u < 0.5 ? 0 : 1
  return bezier(SEGMENTS[part], (u - part * 0.5) * 2)
})

function paintRibbon(context, width, height, time, { tone, strands, breadth }) {
  const palette = TONES[tone]
  const scaleX = width / 1440
  const scaleY = height / 680
  const spine = CENTER.map(([x, y], index) => {
    const u = index / SAMPLES
    return [x * scaleX, (y + LIFT + Math.sin(u * 5.4 + time * 0.42) * 22) * scaleY]
  })
  const frame = spine.map(([x, y], index) => {
    const [px, py] = spine[Math.max(0, index - 1)]
    const [nx, ny] = spine[Math.min(SAMPLES, index + 1)]
    const length = Math.hypot(nx - px, ny - py) || 1
    const u = index / SAMPLES
    const half = breadth * Math.min(scaleX * 1.15, 1) * (0.42 + 0.58 * Math.sin(Math.PI * u))
    return { x, y, ax: (-(ny - py) / length) * half, ay: ((nx - px) / length) * half, twist: 1.5 * Math.sin(u * 4.6 + time * 0.22) + 0.35 }
  })
  const point = (slot, v) => {
    const reach = Math.sin(v * 1.25 + slot.twist)
    return [slot.x + slot.ax * reach, slot.y + slot.ay * reach]
  }
  const trace = (v, backward) => {
    for (let i = 0; i <= SAMPLES; i += 1) {
      const [x, y] = point(frame[backward ? SAMPLES - i : i], v)
      if (i === 0 && !backward) context.moveTo(x, y)
      else context.lineTo(x, y)
    }
  }
  const wash = context.createLinearGradient(0, 0, width, 0)
  palette.fill.forEach((color, index) => wash.addColorStop(index / 2, `rgba(${color},${index === 1 ? 0.34 : 0.12})`))
  context.beginPath()
  trace(-1, false)
  trace(1, true)
  context.closePath()
  context.fillStyle = wash
  context.fill()
  for (let i = 0; i < strands; i += 1) {
    const v = (i / (strands - 1)) * 2 - 1
    const strength = palette.alpha * (0.35 + 0.65 * Math.abs(v))
    const ink = context.createLinearGradient(0, 0, width, 0)
    palette.line.forEach((color, index) => ink.addColorStop(index / 2, `rgba(${color},${index === 1 ? strength : strength * 0.55})`))
    context.beginPath()
    trace(v, false)
    context.strokeStyle = ink
    context.lineWidth = i === 0 || i === strands - 1 ? 1.6 : 0.8
    context.stroke()
  }
}

export function Ribbon({ className = '', tone = 'sky', strands = 30, breadth = 92, ...rest }) {
  const ref = useCanvasLoop((context, width, height, time) => paintRibbon(context, width, height, time, { tone, strands, breadth }))
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none block ${className}`} {...rest} />
}
