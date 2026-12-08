import Lenis from 'lenis'
import { useEffect, useMemo, useRef } from 'react'
import { ScrollContext } from '../../hooks/useSmoothScroll'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../../utils/gsap'

function resolveTop(target) {
  if (typeof target === 'number') return target
  const element = typeof target === 'string' ? document.querySelector(target) : target
  if (!element) return null
  return element.getBoundingClientRect().top + window.scrollY
}

const easeOutExpo = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))

export function SmoothScroll({ children }) {
  const lenisRef = useRef(null)
  const stoppedRef = useRef(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: easeOutExpo,
      smoothWheel: true,
      syncTouch: false,
      respectReducedMotion: false,
    })
    lenisRef.current = lenis
    if (stoppedRef.current) lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const api = useMemo(
    () => ({
      scrollTo(target, options = {}) {
        const top = resolveTop(target)
        if (top === null) return
        const destination = Math.max(0, top + (options.offset ?? 0))
        const lenis = lenisRef.current
        if (lenis) {
          lenis.scrollTo(destination, {
            duration: options.duration ?? 1.4,
            immediate: options.immediate,
            force: true,
            onComplete: options.onComplete,
          })
          return
        }
        window.scrollTo({ top: destination, behavior: options.immediate || prefersReducedMotion() ? 'auto' : 'smooth' })
      },
      stop() {
        stoppedRef.current = true
        lenisRef.current?.stop()
      },
      start() {
        stoppedRef.current = false
        lenisRef.current?.start()
      },
    }),
    [],
  )

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>
}
