import { useEffect, useSyncExternalStore } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const nativeScrollKeys = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '])
const reducedQuery = '(prefers-reduced-motion: reduce)'
const subscribe = (notify) => {
  const media = matchMedia(reducedQuery)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => matchMedia(reducedQuery).matches, () => true)
}

export function useSmoothScrolling(reduced) {
  useEffect(() => {
    if (reduced) return
    let dispose
    let live = true
    import('lenis').then(({ default: Lenis }) => {
      if (!live) return
      const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false, lerp: 0.115 })
      gsap.ticker.lagSmoothing(0)
      const tick = (time) => lenis.raf(time * 1000)
      const onScroll = () => ScrollTrigger.update()
      const handOff = () => {
        if (lenis.isScrolling === 'smooth') lenis.reset()
      }
      const onAnchor = (event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        if (event.target instanceof Element && event.target.closest('a[href^="#"]')) handOff()
      }
      const onKey = (event) => {
        if (nativeScrollKeys.has(event.key)) handOff()
      }
      window.addEventListener('click', onAnchor, true)
      window.addEventListener('keydown', onKey, true)
      window.addEventListener('popstate', handOff)
      lenis.on('scroll', onScroll)
      gsap.ticker.add(tick, false, true)
      dispose = () => {
        window.removeEventListener('click', onAnchor, true)
        window.removeEventListener('keydown', onKey, true)
        window.removeEventListener('popstate', handOff)
        gsap.ticker.remove(tick)
        lenis.off('scroll', onScroll)
        lenis.destroy()
        gsap.ticker.lagSmoothing(500, 33)
      }
    }).catch(() => {})
    return () => {
      live = false
      dispose?.()
    }
  }, [reduced])
}

let aosStarted = false

export function useSupportingMotion(reduced) {
  useEffect(() => {
    if (reduced || aosStarted) return
    let live = true
    Promise.all([import('aos'), import('aos/dist/aos.css')]).then(([{ default: AOS }]) => {
      if (!live || aosStarted) return
      aosStarted = true
      AOS.init({ once: true, duration: 480, offset: 24, disableMutationObserver: true })
    }).catch(() => {})
    return () => { live = false }
  }, [reduced])
}

export { gsap, ScrollTrigger }
