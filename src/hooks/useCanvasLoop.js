import { useEffect, useRef } from 'react'
import { gsap, REDUCED_MOTION } from '../utils/gsap'
import { useMediaQuery } from './useMediaQuery'

export function useCanvasLoop(draw, { step = 2 } = {}) {
  const ref = useRef(null)
  const still = useMediaQuery(REDUCED_MOTION)
  const latest = useRef(draw)
  latest.current = draw

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!context) return
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
    const size = { width: 0, height: 0 }
    let frame = 0
    let running = false

    const paint = (time) => {
      if (!size.width) return
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.clearRect(0, 0, size.width, size.height)
      latest.current(context, size.width, size.height, time)
    }
    const tick = (time) => {
      frame += 1
      if (frame % step === 0) paint(time)
    }
    const resize = () => {
      size.width = canvas.clientWidth
      size.height = canvas.clientHeight
      canvas.width = Math.round(size.width * ratio)
      canvas.height = Math.round(size.height * ratio)
      paint(still ? 4 : gsap.ticker.time)
    }
    const setRunning = (next) => {
      if (still || next === running) return
      running = next
      if (next) gsap.ticker.add(tick)
      else gsap.ticker.remove(tick)
    }
    const sizes = new ResizeObserver(resize)
    const views = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), { rootMargin: '80px' })
    resize()
    sizes.observe(canvas)
    views.observe(canvas)
    return () => {
      setRunning(false)
      sizes.disconnect()
      views.disconnect()
    }
  }, [step, still])

  return ref
}
