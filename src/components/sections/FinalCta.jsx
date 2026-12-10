import { m } from 'framer-motion'
import { useRef, useState } from 'react'
import doctor from '../../assets/people/doctor-tablet.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { partnershipHref } from '../../data/site.config'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { Ribbon } from '../ornaments/Ribbon'
import { GlassRing } from '../ornaments/Shapes'
import { Magnetic } from '../ui/Magnetic'
import { PartnershipLink } from '../ui/PartnershipLink'
import { SmartLink } from '../ui/SmartLink'

export function FinalCta() {
  const { final } = useContent()
  const lang = useLang()
  const scope = useRef(null)
  const [noted, setNoted] = useState(false)
  const hasContact = Boolean(partnershipHref())

  useMotion(
    scope,
    (mm, q) => {
      mm.add(MOTION_OK, () => {
        const panel = q('[data-panel]')[0]
        gsap.from(q('[data-doctor]'), { yPercent: 22, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: panel, start: 'top 66%', once: true } })
        gsap.fromTo(q('[data-ring]'), { rotate: -30, y: 70 }, { rotate: 24, y: -60, ease: 'none', scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.from(q('[data-copy] > *'), { autoAlpha: 0, y: 26, stagger: 0.1, duration: 1, scrollTrigger: { trigger: panel, start: 'top 62%', once: true } })
      })
    },
    [lang],
  )

  return (
    <section id={SECTION_IDS.contact} ref={scope} aria-labelledby="final-title" className="final">
      <div className="shell">
        <div data-panel className="final-panel">
          <div className="final-art">
            <Ribbon tone="light" breadth={120} strands={26} className="final-ribbon" />
            <div data-ring className="final-ring">
              <GlassRing className="h-full w-full" thickness={44} rotate={-28} />
            </div>
          </div>
          <div className="final-person">
            <img data-doctor src={doctor} alt={final.photoAlt} width={1396} height={1106} loading="lazy" decoding="async" />
          </div>
          <div data-copy className="final-copy">
            <h2 id="final-title" className="title">
              {final.title}
            </h2>
            <p>{final.body}</p>
            <div className="final-actions">
              <Magnetic>
                <SmartLink href={`#${SECTION_IDS.ecosystem}`} className="btn btn-white">
                  {final.primary}
                </SmartLink>
              </Magnetic>
              <Magnetic>
                <PartnershipLink className="btn btn-clear" onPending={hasContact ? undefined : () => setNoted(true)}>
                  {final.secondary}
                </PartnershipLink>
              </Magnetic>
            </div>
            {!hasContact && (
              <div aria-live="polite">
                <m.p animate={noted ? { x: [0, 10, 0] } : { x: 0 }} transition={{ duration: 0.5 }} className="final-note" data-noted={noted || undefined}>
                  {final.pending}
                </m.p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
