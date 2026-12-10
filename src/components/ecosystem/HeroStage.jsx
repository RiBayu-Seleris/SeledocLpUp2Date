import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { PRODUCTS } from '../../data/ecosystem'
import { useInView } from '../../hooks/useInView'
import { PhoneConcept } from './PhoneConcept'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'

const HeroNetwork = lazy(() => import('../three/HeroNetwork'))
const routes = [
  'M125 191 C118 242 146 272 249 270',
  'M505 313 C511 383 477 397 388 388',
  'M134 421 C129 460 174 482 267 457',
]

class NetworkBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export function HeroStage({ copy, ecosystem, concept, reduced }) {
  const stage = useRef(null)
  const visible = useInView(stage)
  const [network, setNetwork] = useState('idle')

  useEffect(() => {
    if (reduced || !visible || network !== 'idle') return
    const id = requestAnimationFrame(() => {
      try {
        const context = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true, powerPreference: 'low-power' })
        context?.getExtension('WEBGL_lose_context')?.loseContext()
        setNetwork(context ? 'available' : 'unavailable')
      } catch {
        setNetwork('unavailable')
      }
    })
    return () => cancelAnimationFrame(id)
  }, [network, reduced, visible])

  return (
    <figure className="hero-visual" ref={stage} data-moving={visible && !reduced || undefined}>
      <div className="hero-frame">
        <p className="hero-platform">{copy.platform}</p>
        <div className="hero-orb" aria-hidden="true">
          <div className="hero-orb-glass" />
          {network === 'available' && !reduced && (
            <NetworkBoundary><Suspense fallback={null}>
              <HeroNetwork visible={visible} onLoss={() => setNetwork('unavailable')} />
            </Suspense></NetworkBoundary>
          )}
        </div>
        <svg className="hero-routes" viewBox="0 0 620 560" preserveAspectRatio="none" aria-hidden="true">
          {routes.map((path, index) => (
            <g key={path} data-intro-route style={{ '--route': PRODUCTS[index].color }}>
              <path d={path} className="hero-route-base" vectorEffect="non-scaling-stroke" />
              <path d={path} className="hero-route-flow" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </svg>
        <div className="hero-phone-position">
          <div data-intro-phone><PhoneConcept copy={copy} /></div>
        </div>
        {PRODUCTS.map(({ id, icon, name, color }, index) => (
          <div className={'hero-satellite hero-satellite-' + id} key={id} style={{ '--product-color': color }}>
            <div data-intro-card>
              <SmartLink href={'#' + id} className="hero-product">
                <span className="hero-product-face">
                  <img src={icon} width="27" height="27" alt="" />
                  <span><strong>{name}</strong><small>{ecosystem.platforms[index].role}</small></span>
                  <Icon name="arrowUpRight" size={13} />
                </span>
              </SmartLink>
            </div>
          </div>
        ))}
      </div>
      <figcaption>{concept}</figcaption>
    </figure>
  )
}
