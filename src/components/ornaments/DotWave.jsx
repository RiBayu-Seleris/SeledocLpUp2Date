import { useCanvasLoop } from '../../hooks/useCanvasLoop'

function paintDots(context, width, height, time, color) {
  const gap = 20
  const columns = Math.ceil(width / gap) + 1
  const rows = Math.ceil(height / gap) + 3
  context.fillStyle = color
  for (let column = 0; column < columns; column += 1) {
    const x = column * gap
    const lift = Math.sin(x * 0.012 + time * 0.7) * 18 + Math.sin(x * 0.005 - time * 0.4) * 14
    for (let row = 0; row < rows; row += 1) {
      const y = row * gap + lift - gap
      const crest = 0.5 + 0.5 * Math.sin(x * 0.014 + row * 0.55 + time * 0.8)
      context.globalAlpha = 0.16 + crest * 0.5
      context.beginPath()
      context.arc(x, y, 1.1 + crest * 1.1, 0, Math.PI * 2)
      context.fill()
    }
  }
  context.globalAlpha = 1
}

export function DotWave({ className = '', color = '#78a9d8' }) {
  const ref = useCanvasLoop((context, width, height, time) => paintDots(context, width, height, time, color), { step: 3 })
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none block ${className}`} />
}
