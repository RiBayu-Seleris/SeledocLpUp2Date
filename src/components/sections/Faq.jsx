import { useId, useRef, useState } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { useReveal } from '../../hooks/useReveal'
import { Icon } from '../ui/Icon'
import { AccentText } from '../ui/SectionText'
import { SmartLink } from '../ui/SmartLink'

export function Faq() {
  const scope = useRef(null)
  const base = useId()
  const [open, setOpen] = useState(0)
  const { faq } = useContent()
  useReveal(scope)

  return (
    <section id={SECTION_IDS.faq} ref={scope} aria-labelledby="faq-title" className="faq">
      <div className="shell">
        <div className="faq-frame" data-reveal="0">
          <header className="faq-header">
            <p className="section-pill">{faq.eyebrow}</p>
            <h2 id="faq-title" className="title"><AccentText parts={faq.title} /></h2>
          </header>
          <div className="faq-items">
            {faq.items.map((item, index) => {
              const expanded = open === index
              const question = `${base}-question-${index}`
              const answer = `${base}-answer-${index}`
              return (
                <div className="faq-item" data-expanded={expanded} key={index}>
                  <h3>
                    <button type="button" id={question} aria-expanded={expanded} aria-controls={answer} onClick={() => setOpen(expanded ? -1 : index)} className="faq-question">
                      <span className="faq-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <span>{item.question}</span>
                      <span className="faq-icon"><Icon name={expanded ? 'close' : 'plus'} size={18} strokeWidth={2.5} /></span>
                    </button>
                  </h3>
                  <div id={answer} aria-hidden={!expanded} inert={!expanded} className="faq-answer">
                    <div><p>{item.answer}</p></div>
                  </div>
                </div>
              )
            })}
          </div>
          <SmartLink href={`#${SECTION_IDS.footerContact}`} className="btn btn-bright">{faq.cta}<Icon name="arrowRight" /></SmartLink>
        </div>
      </div>
    </section>
  )
}
