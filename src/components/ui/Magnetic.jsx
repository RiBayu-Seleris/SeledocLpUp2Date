import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../utils/gsap'

export function Magnetic({ children, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const moveX = gsap.quickTo(node, 'x', { duration: 0.5, ease: 'power3.out' })
    const moveY = gsap.quickTo(node, 'y', { duration: 0.5, ease: 'power3.out' })
    const onMove = (event) => {
      const box = node.getBoundingClientRect()
      moveX((event.clientX - box.left - box.width / 2) * 0.16)
      moveY((event.clientY - box.top - box.height / 2) * 0.24)
    }
    const onLeave = () => {
      moveX(0)
      moveY(0)
    }
    node.addEventListener('pointermove', onMove)
    node.addEventListener('pointerleave', onLeave)
    return () => {
      node.removeEventListener('pointermove', onMove)
      node.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf(node)
    }
  }, [])

  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
  )
}
