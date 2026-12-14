import { useRef } from 'react'
import homeSmall from '../../assets/design/visi/hero-700.webp'
import home from '../../assets/design/visi/hero-1100.webp'
import pair from '../../assets/design/visi/subhero-700.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { useReveal } from '../../hooks/useReveal'
import { Icon } from '../ui/Icon'
import { AccentText, FeatureList } from '../ui/SectionText'
import { SmartLink } from '../ui/SmartLink'

const ICONS = ['layers', 'video', 'bolt']

export function Individuals() {
  const scope = useRef(null)
  const { individuals } = useContent()
  useReveal(scope)

  return (
    <section id={SECTION_IDS.individuals} ref={scope} aria-labelledby="individuals-title" className="individuals" data-ambient>
      <div className="individuals-layout shell">
        <div className="individuals-art" data-reveal="0">
          <div className="individuals-home">
            <img
              src={home}
              srcSet={`${homeSmall} 700w, ${home} 1100w`}
              sizes="(min-width: 1440px) 580px, (min-width: 768px) 44vw, 88vw"
              alt={individuals.homeAlt}
              width="1100"
              height="733"
              loading="lazy"
              decoding="async"
            />
          </div>
          <img className="individuals-pair" src={pair} alt={individuals.pairAlt} width="700" height="467" loading="lazy" decoding="async" />
        </div>
        <div className="individuals-copy" data-reveal="1">
          <p className="section-kicker">{individuals.eyebrow}</p>
          <h2 id="individuals-title" className="title"><AccentText parts={individuals.title} /></h2>
          <p className="lede">{individuals.body}</p>
          <FeatureList items={individuals.points} icons={ICONS} />
          <SmartLink href={`#${SECTION_IDS.experience}`} className="btn btn-bright">{individuals.cta}<Icon name="arrowRight" /></SmartLink>
        </div>
      </div>
    </section>
  )
}
