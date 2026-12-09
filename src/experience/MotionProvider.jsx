import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'

export function MotionProvider({ reduced, children }) {
  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
      <LazyMotion features={domAnimation}>{children}</LazyMotion>
    </MotionConfig>
  )
}
