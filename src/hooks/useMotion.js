import { useLayoutEffect } from 'react'
import { gsap } from '../utils/gsap'

export function useMotion(scope, setup, deps = []) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const mm = gsap.matchMedia(root)
    setup(mm, gsap.utils.selector(root), root)
    return () => mm.revert()
  }, deps)
}
