import { useRef } from 'react'
import doctorTall from '../../assets/photos/physician-680.webp'
import doctorWide from '../../assets/photos/physician-1280.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, NARROW, STAGED } from '../../utils/gsap'

export function Experience() {
  const { experience } = useContent()
  const lang = useLang()
  const scope = useRef(null)

  useMotion(
    scope,
    (mm, q, root) => {
      mm.add(STAGED, () => {
        const window_ = { p: 0 }
        const frame = q('[data-frame]')[0]
        const apply = () => {
          const left = 1 - window_.p
          const radius = Math.round(left * 260)
          frame.style.clipPath = `inset(${(left * 13).toFixed(1)}% ${(left * 54).toFixed(1)}% ${(left * 9).toFixed(1)}% ${(left * 5.5).toFixed(1)}% round ${radius}px ${Math.round(left * 60)}px ${radius}px ${Math.round(left * 60)}px)`
        }
        apply()
        const line = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } })
        line
          .to(window_, { p: 1, duration: 1, ease: 'power1.inOut', onUpdate: apply }, 0)
          .fromTo(q('[data-zoom]'), { scale: 1.05, yPercent: 10 }, { scale: 1, yPercent: 0, duration: 1.1, ease: 'power1.inOut' }, 0)
          .from(q('[data-pillar]'), { autoAlpha: 0, y: 34, duration: 0.32, stagger: 0.24, ease: 'power2.out' }, 0.62)
          .to({}, { duration: 0.2 })
        return () => {
          frame.style.clipPath = ''
        }
      })
      mm.add(NARROW, () => {
        gsap.fromTo(q('[data-zoom]'), { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'top top', scrub: true } })
        q('[data-pillar]').forEach((item) => gsap.from(item, { autoAlpha: 0, x: 26, scrollTrigger: { trigger: item, start: 'top 90%', once: true } }))
      })
    },
    [lang],
  )

  return (
    <section id={SECTION_IDS.experience} ref={scope} aria-labelledby="experience-title" data-anchor-offset="0" className="experience">
      <div className="experience-view">
        <div data-frame className="experience-frame">
          <picture>
            <source media="(min-width: 1024px)" srcSet={doctorWide} width={1280} height={854} />
            <img data-zoom src={doctorTall} alt={experience.photoAlt} width={680} height={854} loading="lazy" decoding="async" />
          </picture>
        </div>
        <div className="experience-copy">
          <h2 id="experience-title" className="title">
            {experience.title}
          </h2>
          <p className="lede">{experience.body}</p>
          <dl>
            {experience.pillars.map((pillar) => (
              <div key={pillar.title} data-pillar>
                <dt>{pillar.title}</dt>
                <dd>{pillar.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
