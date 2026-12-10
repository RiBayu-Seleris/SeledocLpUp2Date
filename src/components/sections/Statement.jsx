import { Fragment, useMemo, useRef } from 'react'
import consult from '../../assets/photos/inline-consult.webp'
import fitness from '../../assets/photos/inline-fitness.webp'
import { useContent } from '../../data/content'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { Contours } from '../ornaments/Shapes'

const MEDIA = {
  '{consult}': { src: consult, className: 'statement-consult' },
  '{fitness}': { src: fitness, className: 'statement-fitness' },
}

const MARK = /(\{\w+\})/g

export function Statement() {
  const { statement } = useContent()
  const lang = useLang()
  const scope = useRef(null)
  const parts = useMemo(() => statement.text.split(' ').map((part) => part.split(MARK).filter(Boolean)), [statement.text])
  const plain = statement.text.replace(MARK, '')

  useMotion(
    scope,
    (mm, q) => {
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          q('[data-word]'),
          { opacity: 0.16 },
          { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: q('[data-statement]')[0], start: 'top 82%', end: 'bottom 48%', scrub: true } },
        )
        q('[data-media]').forEach((item) => {
          gsap.fromTo(
            item,
            { '--open': 0 },
            { '--open': 1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: item, start: 'top 80%', once: true } },
          )
        })
        gsap.from(q('[data-note]'), { autoAlpha: 0, y: 20, scrollTrigger: { trigger: q('[data-note]')[0], start: 'top 90%', once: true } })
        gsap.fromTo(q('[data-waves]'), { xPercent: -5 }, { xPercent: 4, ease: 'none', scrollTrigger: { trigger: scope.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    },
    [lang],
  )

  return (
    <section ref={scope} key={lang} className="statement">
      <div data-waves className="statement-waves">
        <Contours className="h-full w-full" opacity={0.42} />
      </div>
      <div className="shell relative">
        <p className="sr-only">{plain}</p>
        <p data-statement aria-hidden="true" className="statement-text">
          {parts.map((pieces, index) => (
            <Fragment key={index}>
              <span className="statement-part">
                {pieces.map((piece) =>
                  MEDIA[piece] ? (
                    <span key={piece} data-media className={`statement-media ${MEDIA[piece].className}`}>
                      <img src={MEDIA[piece].src} alt="" loading="lazy" decoding="async" />
                    </span>
                  ) : (
                    <span key={piece} data-word>
                      {piece}
                    </span>
                  ),
                )}
              </span>{' '}
            </Fragment>
          ))}
        </p>
        <p data-note className="statement-note">
          <strong>{statement.status}</strong>
          <span>{statement.note}</span>
        </p>
      </div>
    </section>
  )
}
