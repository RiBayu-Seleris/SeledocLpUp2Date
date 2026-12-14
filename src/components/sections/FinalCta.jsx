import { useRef, useState } from 'react'
import doctor from '../../assets/design/cta/doctor.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { useReveal } from '../../hooks/useReveal'
import { WaveLines } from '../ornaments/WaveLines'
import { Icon } from '../ui/Icon'
import { PartnershipLink } from '../ui/PartnershipLink'
import { AccentText } from '../ui/SectionText'
import { SmartLink } from '../ui/SmartLink'

export function FinalCta() {
  const scope = useRef(null)
  const [noted, setNoted] = useState(false)
  const { final } = useContent()
  useReveal(scope)

  return (
    <section id={SECTION_IDS.contact} ref={scope} aria-labelledby="final-title" className="final" data-ambient>
      <div className="shell">
        <div className="final-panel">
          <div className="final-decoration" aria-hidden="true"><WaveLines className="final-waves" /></div>
          <div className="final-copy" data-reveal="0">
            <p className="section-pill">{final.eyebrow}</p>
            <h2 id="final-title" className="title"><AccentText parts={final.title} /></h2>
            <p className="lede">{final.body}</p>
            <div className="section-actions">
              <SmartLink href={`#${SECTION_IDS.ecosystem}`} className="btn btn-bright">{final.primary}<Icon name="arrowRight" /></SmartLink>
              <PartnershipLink className="btn btn-clear" onPending={() => setNoted(true)}>{final.secondary}</PartnershipLink>
            </div>
            <div className="final-notice" role="status">{noted && <p>{final.pending}</p>}</div>
          </div>
          <div className="final-portrait" data-reveal="1">
            <img src={doctor} alt={final.photoAlt} width="1281" height="1228" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  )
}
