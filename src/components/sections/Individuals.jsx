import { useRef } from 'react'
import heart from '../../assets/glass/heart.webp'
import homeSmall from '../../assets/photos/at-home-640.webp'
import home from '../../assets/photos/at-home-1050.webp'
import pair from '../../assets/photos/pair.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK, WIDE } from '../../utils/gsap'
import { GlassRing } from '../ornaments/Shapes'
import { SmartLink } from '../ui/SmartLink'

export function Individuals() {
  const { individuals } = useContent()
  const lang = useLang()
  const scope = useRef(null)

  useMotion(
    scope,
    (mm, q, root) => {
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          q('[data-beat]'),
          { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: q('[data-collage]')[0], start: 'top 70%', end: 'bottom 45%', scrub: 0.5 } },
        )
        gsap.from(q('[data-heart]'), { scale: 0.3, autoAlpha: 0, rotate: -24, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: q('[data-collage]')[0], start: 'top 62%', once: true } })
        q('[data-point]').forEach((item) => {
          gsap.from(item, { autoAlpha: 0, x: 44, duration: 1, scrollTrigger: { trigger: item, start: 'top 88%', once: true } })
        })
      })
      mm.add(WIDE, () => {
        const scrub = { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true }
        gsap.fromTo(q('[data-home]'), { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: scrub })
        gsap.fromTo(q('[data-pair]'), { y: 90 }, { y: -70, ease: 'none', scrollTrigger: scrub })
        gsap.fromTo(q('[data-ring]'), { y: -60, rotate: -14 }, { y: 120, rotate: 18, ease: 'none', scrollTrigger: scrub })
      })
    },
    [lang],
  )

  return (
    <section id={SECTION_IDS.individuals} ref={scope} aria-labelledby="individuals-title" className="individuals">
      <div className="individuals-grid">
        <div data-collage className="collage">
          <div data-ring className="collage-ring">
            <GlassRing className="h-full w-full" thickness={34} />
          </div>
          <div className="collage-home petal">
            <img
              data-home
              src={home}
              srcSet={`${homeSmall} 640w, ${home} 1050w`}
              sizes="(min-width: 1024px) 52vw, 130vw"
              alt={individuals.homeAlt}
              width={1050}
              height={700}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div data-pair className="collage-pair">
            <img src={pair} alt={individuals.pairAlt} width={877} height={554} loading="lazy" decoding="async" />
          </div>
          <svg viewBox="0 0 900 160" fill="none" aria-hidden="true" className="collage-beat">
            <path data-beat pathLength="1" d="M0 96H300l26-14 22 14h44l24-82 34 138 30-96 22 40h398" stroke="#16b9e2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <div data-heart className="collage-heart">
            <img src={heart} alt="" width={326} height={277} loading="lazy" decoding="async" className="float-slow block h-auto w-full" />
          </div>
        </div>

        <div className="individuals-copy">
          <h2 id="individuals-title" className="title">
            {individuals.title}
          </h2>
          <p className="lede">{individuals.body}</p>
          <ul>
            {individuals.points.map((point) => (
              <li key={point.title} data-point>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </li>
            ))}
          </ul>
          <SmartLink href={`#${SECTION_IDS.experience}`} className="btn btn-primary">
            {individuals.cta}
          </SmartLink>
        </div>
      </div>
    </section>
  )
}
