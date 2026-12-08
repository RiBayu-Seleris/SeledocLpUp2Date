import { Component, Suspense, useEffect, useRef, useState } from 'react'
import { useInViewport } from '../../hooks/useInViewport'
import { hasWebGL } from '../../utils/webgl'

class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function SceneFrame({ render, fallback = null, className = '', rootMargin = '200px 0px', ...rest }) {
  const host = useRef(null)
  const near = useInViewport(host, { rootMargin: '600px 0px', once: true })
  const active = useInViewport(host, { rootMargin })
  const [supported, setSupported] = useState(null)

  useEffect(() => {
    setSupported(hasWebGL())
  }, [])

  return (
    <div ref={host} className={className} aria-hidden="true" {...rest}>
      {supported === false && fallback}
      {supported && near && (
        <SceneBoundary fallback={fallback}>
          <Suspense fallback={null}>{render({ active })}</Suspense>
        </SceneBoundary>
      )}
    </div>
  )
}
