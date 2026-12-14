import { useRef } from 'react'
import team from '../../assets/design/collaboration/team-meeting.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { useReveal } from '../../hooks/useReveal'
import { WaveLines } from '../ornaments/WaveLines'
import { Icon } from '../ui/Icon'
import { PartnershipLink } from '../ui/PartnershipLink'
import { AccentText } from '../ui/SectionText'

const ICONS = ['layers', 'code', 'group', 'target']

export function Business() {
  const scope = useRef(null)
  const { business } = useContent()
  useReveal(scope)

  return (
    <section id={SECTION_IDS.partners} ref={scope} aria-labelledby="partners-title" className="business" data-ambient>
      <div className="shell">
        <div className="business-layout">
          <div className="business-copy" data-reveal="0">
            <p className="section-kicker">{business.eyebrow}</p>
            <h2 id="partners-title" className="title"><AccentText parts={business.title} /></h2>
            <p className="lede">{business.body}</p>
            <PartnershipLink className="btn btn-primary">{business.cta}<Icon name="arrowRight" /></PartnershipLink>
          </div>
          <div className="business-art" data-reveal="1">
            <img src={team} alt={business.photoAlt} width="1672" height="941" loading="lazy" decoding="async" />
          </div>
        </div>
        <ul className="business-tiles">
          {business.tiles.map((tile, index) => (
            <li key={ICONS[index]} data-reveal={index}>
              <div className="business-tile">
                <span className="feature-icon"><Icon name={ICONS[index]} size={27} /></span>
                <div><h3>{tile.title}</h3><p>{tile.body}</p></div>
                {index === business.tiles.length - 1 && <WaveLines className="business-tile-waves" />}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
