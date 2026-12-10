import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { useContent } from '../../data/content'
import { PRODUCTS } from '../../data/ecosystem'
import { useMotionScene } from '../../experience/motion'
import { useInView } from '../../hooks/useInView'
import { OrbitalScene } from '../ecosystem/OrbitalScene'
import { Icon } from '../ui/Icon'
import { RevealWords } from '../ui/RevealWords'
import { SmartLink } from '../ui/SmartLink'

function fragmentProduct() {
  return PRODUCTS.findIndex(({ id }) => location.hash === '#' + id)
}

function setupEcosystem({ gsap }, section) {
  gsap.from('.ecosystem-heading .reveal-word', {
    opacity: 0, y: 16, ease: 'power3.out', stagger: 0.042, duration: 0.48,
    scrollTrigger: { trigger: section.querySelector('.ecosystem-heading'), start: 'top 90%', once: true },
  })
}

export function Ecosystem({ reduced }) {
  const { ecosystem, ui } = useContent()
  const [selected, setSelected] = useState(() => Math.max(0, fragmentProduct()))
  const [paused, setPaused] = useState(() => fragmentProduct() >= 0)
  const section = useRef(null)
  const stage = useRef(null)
  const visible = useInView(stage)

  function select(index) {
    setPaused(true)
    setSelected(index)
  }

  useEffect(() => {
    const fromFragment = () => {
      const index = fragmentProduct()
      if (index >= 0) select(index)
    }
    window.addEventListener('hashchange', fromFragment)
    return () => window.removeEventListener('hashchange', fromFragment)
  }, [])

  useMotionScene(reduced, section, setupEcosystem, 'all')

  return (
    <section ref={section} id="ecosystem" className="ecosystem section-space" tabIndex={-1} aria-labelledby="ecosystem-title">
      <span id="intelligence" className="legacy-anchor" tabIndex={-1} />
      <div className="shell">
        <header className="ecosystem-heading">
          <div>
            <p className="eyebrow">{ecosystem.label}</p>
            <h2 id="ecosystem-title" aria-label={ecosystem.title}><RevealWords>{ecosystem.title}</RevealWords></h2>
          </div>
          <p className="lede">{ecosystem.body}</p>
        </header>
        <div className="ecosystem-stage" ref={stage}>
          {PRODUCTS.map(({ id }) => <span key={id} id={id} className="legacy-anchor" tabIndex={-1} />)}
          <OrbitalScene copy={ecosystem} selected={selected} onSelect={select} paused={paused} setPaused={setPaused} reduced={reduced} visible={visible} />
          <div className="orbit-panels" onFocus={() => setPaused(true)}>
            {PRODUCTS.map(({ name, url, id, icon, color }, index) => {
              const { role, body, features } = ecosystem.platforms[index]
              const active = selected === index
              return (
                <m.div
                  key={id} className="orbit-panel" style={{ '--panel-accent': color }}
                  role="tabpanel" id={'applications-panel-' + index} aria-labelledby={'applications-tab-' + index}
                  aria-hidden={!active} inert={!active} tabIndex={active ? 0 : -1}
                  data-active={active || undefined} initial={false} animate={{ opacity: active ? 1 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.24, ease: 'easeInOut' }}
                >
                  <img className="orbit-product-logo" src={icon} alt="" />
                  <p className="orbit-product-role">{role}</p>
                  <h3>{name}</h3>
                  <p className="orbit-product-body">{body}</p>
                  <ul>{features.map((feature) => <li key={feature}><Icon name="check" size={15} />{feature}</li>)}</ul>
                  <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">{ui.official}<Icon name="arrowUpRight" size={16} /></a>
                </m.div>
              )
            })}
          </div>
        </div>
        <SmartLink href="#how-it-works" className="text-link ecosystem-next">{ui.next}<Icon name="arrowDown" size={16} /></SmartLink>
      </div>
    </section>
  )
}
