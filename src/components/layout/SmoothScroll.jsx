import Lenis from 'lenis'
import { useEffect, useMemo, useRef } from 'react'
import { ScrollContext } from '../../hooks/useSmoothScroll'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { gsap, prefersReducedMotion, REDUCED_MOTION, ScrollTrigger } from '../../utils/gsap'
import { anchorTop } from '../../utils/layout'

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
  const reduced = useMediaQuery(REDUCED_MOTION)

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ duration: 1.1, easing: easeOutExpo, smoothWheel: true, syncTouch: false })
    lenisRef.current = lenis
    if (stoppedRef.current) lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  useEffect(() => {
    const initialHash = location.hash
    let active = true
    document.fonts.ready.then(() => {
      if (!active) return
      ScrollTrigger.refresh()
      const top = initialHash && location.hash === initialHash ? anchorTop(initialHash.slice(1)) : null
      if (top === null) return
      if (lenisRef.current) lenisRef.current.scrollTo(top, { immediate: true })
      else window.scrollTo({ top, behavior: 'instant' })
    })
    return () => { active = false }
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
