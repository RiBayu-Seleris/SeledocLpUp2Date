import { useEffect, useSyncExternalStore } from 'react'

const nativeScrollKeys = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '])
const reducedQuery = '(prefers-reduced-motion: reduce)'
const desktopMotion = '(min-width: 760px) and (pointer: fine)'
export const journeyMotion = '(min-width: 1024px) and (min-height: 680px) and (pointer: fine)'
const loadScrollMotion = () => import('./scrollMotion')
const easeOutExpo = (time) => time === 1 ? 1 : 1 - 2 ** (-10 * time)

const subscribe = (notify) => {
  const media = matchMedia(reducedQuery)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => matchMedia(reducedQuery).matches, () => true)
}

export function useMotionScene(reduced, scope, setup, query = desktopMotion) {
  useEffect(() => {
    if (reduced) return
    const media = matchMedia(query)
    let generation = 0
    let dispose

    function update() {
      const revision = ++generation
      dispose?.()
      dispose = undefined
      if (!media.matches) return
      loadScrollMotion().then((runtime) => {
        if (revision !== generation) return
        const scene = runtime.gsap.context(() => setup(runtime, scope?.current), scope?.current)
        dispose = () => scene.revert()
      }).catch(() => {})
    }

    update()
    media.addEventListener('change', update)
    return () => {
      generation++
      media.removeEventListener('change', update)
      dispose?.()
    }
  }, [reduced, scope, setup, query])
}

export function useSmoothScrolling() {
  useEffect(() => {
    let dispose
    let live = true
    Promise.all([loadScrollMotion(), import('lenis')]).then(([{ gsap, ScrollTrigger }, { default: Lenis }]) => {
      if (!live) return
      const lenis = new Lenis({
        duration: 1.1, easing: easeOutExpo, smoothWheel: true, syncTouch: false, respectReducedMotion: false,
      })
      gsap.ticker.lagSmoothing(0)
      const tick = (time) => lenis.raf(time * 1000)
      const onScroll = () => ScrollTrigger.update()
      const handOff = () => {
        if (lenis.isScrolling === 'smooth') lenis.reset()
      }
      const onAnchor = (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        const link = event.target instanceof Element && event.target.closest('a[href^="#"]')
        const hash = link?.getAttribute('href')
        const target = hash && document.getElementById(hash.slice(1))
        if (!target) return
        event.preventDefault()
        handOff()
        const previous = location.href
        if (location.hash !== hash) history.pushState(null, '', hash)
        window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL: previous, newURL: location.href }))
        target.focus({ preventScroll: true })
        const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
        const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
        lenis.scrollTo(window.scrollY + target.getBoundingClientRect().top, { offset: -padding - margin })
      }
      const onKey = (event) => {
        if (nativeScrollKeys.has(event.key)) handOff()
      }
      window.addEventListener('click', onAnchor)
      window.addEventListener('keydown', onKey, true)
      window.addEventListener('popstate', handOff)
      window.addEventListener('seledoc:scroll-jump', handOff)
      lenis.on('scroll', onScroll)
      gsap.ticker.add(tick, false, true)
      dispose = () => {
        window.removeEventListener('click', onAnchor)
        window.removeEventListener('keydown', onKey, true)
        window.removeEventListener('popstate', handOff)
        window.removeEventListener('seledoc:scroll-jump', handOff)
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
  }, [])
}

function setupEditorial({ gsap }) {
  gsap.utils.toArray('.editorial-photo').forEach((figure) => {
    gsap.fromTo(figure.querySelector('img'), { yPercent: -3 }, {
      yPercent: 3, ease: 'none',
      scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })
  gsap.utils.toArray('.editorial-copy').forEach((copy) => {
    gsap.fromTo(copy, { y: 14 }, {
      y: 0, ease: 'none',
      scrollTrigger: { trigger: copy, start: 'top 93%', end: 'top 50%', scrub: true },
    })
  })
  gsap.fromTo('.closing-orbits', { x: 24, rotate: -7 }, {
    x: 0, rotate: 0, ease: 'none',
    scrollTrigger: { trigger: '.closing', start: 'top bottom', end: 'bottom bottom', scrub: true },
  })
}

export function useEditorialMotion(reduced) {
  useMotionScene(reduced, null, setupEditorial)
}
