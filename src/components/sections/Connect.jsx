import { useRef } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS, PRODUCTS } from '../../data/ecosystem'
import { useMotion } from '../../hooks/useMotion'
import { useReveal } from '../../hooks/useReveal'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { WaveLines } from '../ornaments/WaveLines'
import { EcosystemIcon } from '../ui/EcosystemIcon'
import { Icon } from '../ui/Icon'
import { SELEDOC_LOGO } from '../ui/ProductLogo'

const ICONS = ['layers', 'target', 'video', 'person']
const SPREAD = { selora: [0, -24], selica: [-22, 11], selfit: [22, 11] }

export function Connect() {
  const scope = useRef(null)
  const { connect, ui } = useContent()
  useReveal(scope)

  useMotion(scope, (media, select) => {
    media.add(MOTION_OK, () => {
      const nodes = select('.connect-node')
      const spread = (axis) => (index) => SPREAD[nodes[index].dataset.app][axis]
      gsap
        .timeline({ scrollTrigger: { trigger: select('.connect-diagram')[0], start: 'top 82%', once: true } })
        .from(nodes, { opacity: 0, xPercent: spread(0), yPercent: spread(1), duration: 1.25, ease: 'power3.out', stagger: 0.07, clearProps: 'opacity,transform' })
        .from(select('.connect-app'), { opacity: 0, duration: 0.5, stagger: 0.08, clearProps: 'opacity' }, '-=0.5')
        .from(select('.connect-logo'), { opacity: 0, scale: 0.86, duration: 0.6, ease: 'back.out(1.7)', clearProps: 'opacity,transform' }, '-=0.4')
    })
  })

  return (
    <section id={SECTION_IDS.connect} ref={scope} aria-labelledby="connect-title" className="connect" data-ambient>
      <WaveLines className="connect-waves" />
      <div className="shell">
        <header className="connect-heading" data-reveal="0">
          <h2 id="connect-title" className="title">{connect.title[0]}<br /><strong>{connect.title[1]}</strong></h2>
          <p>{connect.body}</p>
        </header>
        <div className="connect-diagram">
          <ul>
            {APPS.map((app, index) => (
              <li key={app} data-app={app} className="connect-node">
                <div className="connect-app">
                  <EcosystemIcon product={app} />
                  <b>{PRODUCTS[app].name}</b>
                  <span>{connect.labels[index]}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="connect-logo logo-plate">
            <img src={SELEDOC_LOGO.src} alt={ui.logoAlt} width={SELEDOC_LOGO.width} height={SELEDOC_LOGO.height} loading="lazy" decoding="async" />
          </div>
        </div>
        <ul className="connect-notes">
          {connect.steps.map((step, index) => (
            <li key={ICONS[index]} data-reveal={index}>
              <Icon name={ICONS[index]} size={28} />
              <div><h3>{step.title}</h3><p>{step.body}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
