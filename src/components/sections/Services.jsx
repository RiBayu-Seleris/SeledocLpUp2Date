import { useState } from 'react'
import { m } from 'framer-motion'
import { useContent } from '../../data/content'
import atHome from '../../assets/editorial/at-home.webp'
import followup from '../../assets/editorial/followup.webp'
import laboratory from '../../assets/editorial/laboratory.webp'
import { Icon } from '../ui/Icon'
import { SelectionPanel, Selector } from '../ui/Selector'

const icons = ['video', 'layers', 'file', 'flask', 'building', 'heart']
const photography = {
  0: { src: atHome, width: 1050, height: 700 },
  3: { src: laboratory, width: 280, height: 131 },
  5: { src: followup, width: 335, height: 131 },
}

export function Services({ reduced }) {
  const { services, ui } = useContent()
  const [active, setActive] = useState(0)

  return (
    <section id="services" className="services section-space" tabIndex={-1} aria-labelledby="services-title">
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow">{services.label}</p>
          <h2 id="services-title">{services.title}</h2>
          <p className="lede">{services.body}</p>
        </div>
        <div className="services-grid">
          <Selector id="care" label={services.label} items={services.items} active={active} onSelect={setActive} className="service-tabs" vertical>
            {({ short }, index) => <><Icon name={icons[index]} size={20} /><span>{short}</span><Icon name="arrowRight" size={16} className="service-arrow" /></>}
          </Selector>
          <div className="service-display">
            {services.items.map(({ title, body, detail }, index) => (
              <SelectionPanel key={index} id="care" index={index} active={active} className="service-panel">
                <m.div className="service-card" initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.25 }}>
                  <div className={'service-art service-art-' + index} aria-hidden="true">
                    {photography[index] && <img {...photography[index]} alt="" loading="lazy" decoding="async" />}
                    {index !== 0 && <div className="service-art-glyph"><Icon name={icons[index]} size={45} strokeWidth={1.25} /></div>}
                    <span className="image-note">{ui.concept}</span>
                  </div>
                  <div className="service-copy">
                    <p className="eyebrow">{detail}</p>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </m.div>
              </SelectionPanel>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
