import { useRef } from 'react'
import phone from '../../assets/design/consult/phone-mockup-sementara.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { useReveal } from '../../hooks/useReveal'
import { BlueCurves } from '../ornaments/WaveLines'
import { AccentText, FeatureList } from '../ui/SectionText'

const ICONS = ['video', 'doctor', 'layers']

export function Experience() {
  const scope = useRef(null)
  const { experience } = useContent()
  useReveal(scope)

  return (
    <section id={SECTION_IDS.experience} ref={scope} aria-labelledby="experience-title" className="experience" data-ambient>
      <BlueCurves />
      <div className="experience-layout shell">
        <div className="experience-copy" data-reveal="0">
          <p className="section-kicker">{experience.eyebrow}</p>
          <h2 id="experience-title" className="title"><AccentText parts={experience.title} /></h2>
          <p className="lede">{experience.body}</p>
        </div>
        <figure className="experience-figure" data-reveal="1">
          <img src={phone} alt={experience.photoAlt} width="630" height="861" loading="lazy" decoding="async" />
          <figcaption>{experience.concept}</figcaption>
        </figure>
        <FeatureList items={experience.pillars} icons={ICONS} />
      </div>
    </section>
  )
}
