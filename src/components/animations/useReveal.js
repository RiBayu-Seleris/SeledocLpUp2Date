import { useLayoutEffect } from 'react'
import { gsap, MOTION_OK } from '../../utils/gsap'

export function useReveal(scope, { selector = '[data-reveal]', start = 'top 82%', y = 26, stagger = 0.08 } = {}) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const groups = new Map()
      root.querySelectorAll(selector).forEach((element) => {
        const group = element.closest('[data-reveal-group]') ?? root
        if (!groups.has(group)) groups.set(group, [])
        groups.get(group).push(element)
      })
      groups.forEach((elements, group) => {
        gsap.set(elements, { autoAlpha: 0, y })
        gsap.to(elements, {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          stagger,
          scrollTrigger: { trigger: group, start, once: true },
        })
      })
    })
    return () => mm.revert()
  }, [scope, selector, start, y, stagger])
}
