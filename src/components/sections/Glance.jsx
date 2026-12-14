import { useRef } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS } from '../../data/ecosystem'
import { useReveal } from '../../hooks/useReveal'
import { WaveLines } from '../ornaments/WaveLines'
import { ProductLogo } from '../ui/ProductLogo'
import { AccentText } from '../ui/SectionText'

export function Glance() {
  const scope = useRef(null)
  const { glance } = useContent()
  useReveal(scope)

  const extras = [
    <p key="status" className="glance-status">
      <span aria-hidden="true" />
      {glance.status}
    </p>,
    <ul key="apps" className="glance-apps">
      {APPS.map((app) => (
        <li key={app}>
          <ProductLogo product={app} size={19} />
        </li>
      ))}
    </ul>,
    <ul key="fields" className="glance-fields">
      {glance.fields.map((field) => (
        <li key={field}>{field}</li>
      ))}
    </ul>,
  ]

  return (
    <section id={SECTION_IDS.glance} ref={scope} aria-labelledby="glance-title" className="glance" data-ambient>
      <div className="shell">
        <header className="glance-head" data-reveal="0">
          <div>
            <p className="section-kicker">{glance.eyebrow}</p>
            <h2 id="glance-title" className="title"><AccentText parts={glance.title} /></h2>
          </div>
          <p className="lede">{glance.body}</p>
        </header>
        <ul className="glance-stats">
          {glance.stats.map((stat, index) => (
            <li key={stat.value} data-reveal={index + 1}>
              <article className="glance-card" data-tone={index === 0 ? 'deep' : undefined}>
                {index === 0 && <WaveLines className="glance-waves" />}
                <h3>
                  <span className="glance-value">{stat.value}</span>
                  <span className="glance-label">{stat.title}</span>
                </h3>
                <p>{stat.body}</p>
                <div className="glance-extra">{extras[index]}</div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
