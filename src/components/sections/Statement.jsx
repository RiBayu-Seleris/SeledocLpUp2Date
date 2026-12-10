import { useRef } from 'react'
import { useContent } from '../../data/content'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { WaveField } from '../ornaments/WaveField'

export function Statement() {
  const { statement } = useContent()
  const lang = useLang()
  const scope = useRef(null)

  useMotion(
    scope,
    (mm, q) => {
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          q('[data-word]'),
          { opacity: 0.16 },
          { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: q('[data-statement]')[0], start: 'top 82%', end: 'bottom 52%', scrub: true } },
        )
      })
    },
    [lang],
  )

  return (
    <section ref={scope} key={lang} className="statement">
      <WaveField className="statement-waves" />
      <div className="shell relative">
        <p className="sr-only">{statement.text}</p>
        <p data-statement aria-hidden="true" className="statement-text">
          {statement.text.split(' ').map((word, index) => (
            <span key={index} data-word>
              {word}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
