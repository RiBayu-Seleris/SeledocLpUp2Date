import { useRef } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS, PRODUCTS } from '../../data/ecosystem'
import { useReveal } from '../../hooks/useReveal'
import { WaveLines } from '../ornaments/WaveLines'
import { EcosystemIcon } from '../ui/EcosystemIcon'
import { Icon } from '../ui/Icon'
import { SELEDOC_LOGO } from '../ui/ProductLogo'

const ICONS = ['layers', 'target', 'video', 'person']

export function Connect() {
  const scope = useRef(null)
  const { connect, ui } = useContent()
  useReveal(scope)

  return (
    <section id={SECTION_IDS.connect} ref={scope} aria-labelledby="connect-title" className="connect">
      <WaveLines className="connect-waves" />
      <div className="shell">
        <header className="connect-heading" data-reveal="0">
          <h2 id="connect-title" className="title">{connect.title[0]}<br /><strong>{connect.title[1]}</strong></h2>
          <p>{connect.body}</p>
        </header>
        <div className="connect-diagram">
          <ul>
            {APPS.map((app, index) => (
              <li key={app} data-app={app} className="connect-node" data-reveal={index + 1}>
                <div className="connect-app">
                  <EcosystemIcon product={app} />
                  <b>{PRODUCTS[app].name}</b>
                  <span>{connect.labels[index]}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="connect-logo logo-plate" data-reveal="3">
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
