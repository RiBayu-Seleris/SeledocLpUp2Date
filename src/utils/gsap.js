import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
gsap.defaults({ ease: 'power3.out', duration: 0.9 })
ScrollTrigger.config({ ignoreMobileResize: true })

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const WIDE = `(min-width: 1024px) and ${MOTION_OK}`
export const STAGED = `(min-width: 1024px) and (min-height: 620px) and ${MOTION_OK}`
export const STAGED_COMPACT = `(max-width: 1023.98px) and (min-height: 600px) and (orientation: portrait) and ${MOTION_OK}`
export const NARROW = `(max-width: 1023.98px) and ${MOTION_OK}`

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION).matches
}

export { gsap, ScrollTrigger }
