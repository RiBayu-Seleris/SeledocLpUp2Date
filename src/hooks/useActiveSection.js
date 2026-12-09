import { useEffect, useState } from 'react'
import { ScrollTrigger } from '../experience/motion'

export function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState('')

  useEffect(() => {
    if (!enabled) return
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    let ranges = []
    let offset = 0
    let frame = 0

    const update = () => {
      frame = 0
      const readingLine = window.scrollY + offset
      const section = ranges.find(({ top, bottom }) => top <= readingLine && bottom > readingLine)
      setActive(section?.id ?? '')
    }
    const measure = () => {
      const scroll = window.scrollY
      offset = Math.min(140, window.innerHeight * 0.24)
      ranges = sections.map((element) => {
        const { top, bottom } = element.getBoundingClientRect()
        return { id: element.id, top: top + scroll, bottom: bottom + scroll }
      })
      update()
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = 'ResizeObserver' in window ? new ResizeObserver(measure) : null

    measure()
    sections.forEach((section) => observer?.observe(section))
    observer?.observe(document.body)
    ScrollTrigger.addEventListener('refresh', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      observer?.disconnect()
      ScrollTrigger.removeEventListener('refresh', measure)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(frame)
    }
  }, [enabled, ids])

  return active
}
