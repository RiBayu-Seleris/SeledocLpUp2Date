import { AnimatePresence, m } from 'framer-motion'
import { useId, useRef, useState } from 'react'
import shield from '../../assets/glass/shield.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK } from '../../utils/gsap'

export function Faq() {
  const { faq } = useContent()
  const lang = useLang()
  const scope = useRef(null)
  const base = useId()
  const [open, setOpen] = useState(0)

  useMotion(
    scope,
    (mm, q) => {
      mm.add(MOTION_OK, () => {
        gsap.from(q('[data-rule]'), { scaleX: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: q('[data-list]')[0], start: 'top 82%', once: true } })
        gsap.from(q('[data-shield]'), { autoAlpha: 0, y: 50, rotate: -18, duration: 1.2, scrollTrigger: { trigger: q('[data-shield]')[0], start: 'top 92%', once: true } })
      })
    },
    [lang],
  )

  return (
    <section id={SECTION_IDS.faq} ref={scope} aria-labelledby="faq-title" className="faq">
      <div className="shell faq-grid">
        <div className="faq-side">
          <h2 id="faq-title" className="title">
            {faq.title}
          </h2>
          <div data-shield className="faq-shield">
            <img src={shield} alt="" width={247} height={274} loading="lazy" decoding="async" className="float-slow block h-auto w-full" />
          </div>
        </div>
        <ul data-list className="faq-list">
          {faq.items.map((item, index) => {
            const shown = open === index
            return (
              <li key={item.question}>
                <span data-rule aria-hidden="true" className="faq-rule" />
                <h3>
                  <button type="button" id={`${base}-q${index}`} aria-expanded={shown} aria-controls={`${base}-a${index}`} onClick={() => setOpen(shown ? -1 : index)} className="faq-question">
                    <span>{item.question}</span>
                    <span aria-hidden="true" className="faq-sign" data-open={shown || undefined} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {shown && (
                    <m.div
                      id={`${base}-a${index}`}
                      role="region"
                      aria-labelledby={`${base}-q${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="faq-answer">{item.answer}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
