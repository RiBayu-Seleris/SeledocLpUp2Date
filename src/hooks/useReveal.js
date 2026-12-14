import { gsap, MOTION_OK } from '../utils/gsap'
import { useMotion } from './useMotion'

export function useReveal(scope) {
  useMotion(scope, (media, select) => {
    media.add(MOTION_OK, () => {
      const targets = select('[data-reveal]')
      targets.forEach((target) => {
        gsap.from(target, {
          opacity: 0,
          y: 18,
          duration: 0.65,
          delay: Number(target.dataset.reveal) * 0.08,
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: target, start: 'top 93%', once: true },
        })
      })
    })
  })
}
