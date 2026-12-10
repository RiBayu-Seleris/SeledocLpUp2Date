import { LazyMotion, MotionConfig } from 'framer-motion'

const loadFeatures = () => import('./motionFeatures').then(({ default: features }) => features)

export function MotionProvider({ reduced, children }) {
  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
      <LazyMotion features={loadFeatures}>{children}</LazyMotion>
    </MotionConfig>
  )
}
