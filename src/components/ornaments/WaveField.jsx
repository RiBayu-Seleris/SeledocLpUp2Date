import { useCanvasLoop } from '../../hooks/useCanvasLoop'

const LINES = 16
const WATER = new Set([6, 10, 14])

function paintWaves(context, width, height, time) {
  const scale = Math.max(width, 620) / 1440
  const lift = Math.min(1, height / 620)
  const ink = context.createLinearGradient(0, 0, width, 0)
  ink.addColorStop(0, '#a4d6f6')
  ink.addColorStop(0.5, '#5cb0ec')
  ink.addColorStop(1, '#84dcf4')
  for (let index = 0; index < LINES; index += 1) {
    const u = index / (LINES - 1)
    context.beginPath()
    for (let x = -12; x <= width + 12; x += 8) {
      const s = x / scale
      const swell = 0.7 + 0.3 * Math.sin(s * 0.0017 - time * 0.2)
      const y =
        height * (0.36 + 0.44 * u) +
        Math.sin(s * 0.0046 - time * 0.72 + u * 1.9) * (30 + 22 * u) * swell * lift +
        Math.sin(s * 0.0024 + time * 0.34 + u * 2.6) * (34 - 12 * u) * lift +
        Math.sin(s * 0.0108 - time * 1.2 + u * 4.1) * 5 * lift
      if (x === -12) context.moveTo(x, y)
      else context.lineTo(x, y)
    }
    context.globalAlpha = 0.14 + 0.5 * u
    context.lineWidth = 1 + 0.5 * u
    context.strokeStyle = ink
    context.stroke()
    if (WATER.has(index)) {
      context.lineTo(width + 12, height)
      context.lineTo(-12, height)
      context.closePath()
      context.globalAlpha = 0.07
      context.fillStyle = ink
      context.fill()
    }
  }
  context.globalAlpha = 1
}

export function WaveField({ className = '' }) {
  const ref = useCanvasLoop(paintWaves, { step: 1 })
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none block ${className}`} />
}
