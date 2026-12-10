import { useCallback, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { useContent } from '../../data/content'
import { PRODUCTS } from '../../data/ecosystem'
import { journeyMotion, useMotionScene } from '../../experience/motion'
import physician from '../../assets/editorial/physician-750.webp'
import screening from '../../assets/editorial/screening.webp'
import followup from '../../assets/editorial/followup.webp'
import { BrandMark } from '../ui/BrandMark'
import { Icon } from '../ui/Icon'
import { SelectionPanel, Selector } from '../ui/Selector'

const icons = ['compass', 'layers', 'video', 'file', 'heart']
const stepNumber = (index) => String(index + 1).padStart(2, '0')
const images = [screening, undefined, physician, undefined, followup]

export function Journey({ reduced, restorePosition }) {
  const { journey, ui } = useContent()
  const section = useRef(null)
  const display = useRef(null)
  const pin = useRef(null)
  const [active, setActive] = useState(0)

  const total = journey.steps.length
  const setupJourney = useCallback(({ gsap, ScrollTrigger }) => {
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 90
    const wasBelow = section.current.getBoundingClientRect().bottom < offset
    const originalTop = window.scrollY
    const originalHeight = section.current.offsetHeight
    const tween = gsap.to(display.current, {
      '--journey-progress': 1, '--stage-angle': '2deg', ease: 'none',
      scrollTrigger: {
        trigger: section.current,
        start: () => 'top ' + (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 90) + 'px',
        end: () => '+=' + Math.round(window.innerHeight * 0.45 * total),
        pin: display.current,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        scrub: 0.33,
        onUpdate: ({ progress }) => setActive(Math.min(total - 1, Math.floor(progress * total))),
      },
    })
    pin.current = tween.scrollTrigger
    ScrollTrigger.refresh()
    if (restorePosition.current !== null) {
      const top = section.current.getBoundingClientRect().top + window.scrollY + restorePosition.current
      restorePosition.current = null
      window.scrollTo({ top, behavior: 'instant' })
      ScrollTrigger.update()
    } else if (wasBelow && Math.abs(window.scrollY - originalTop) < 2) {
      window.scrollTo({ top: originalTop + section.current.offsetHeight - originalHeight, behavior: 'instant' })
    }
    return () => { pin.current = null }
  }, [restorePosition, total])

  useMotionScene(reduced, section, setupJourney, journeyMotion)

  function choose(index) {
    const trigger = pin.current
    if (trigger?.isActive) {
      const top = trigger.start + (trigger.end - trigger.start) * (index + 0.48) / journey.steps.length
      window.dispatchEvent(new Event('seledoc:scroll-jump'))
      window.scrollTo({ top, behavior: 'instant' })
      trigger.update()
    }
    setActive(index)
  }

  return (
    <section id="how-it-works" className="journey" ref={section} tabIndex={-1} aria-labelledby="journey-title">
      <span className="legacy-anchor" id="experience" tabIndex={-1} />
      <div ref={display} className="journey-pin">
        <div className="shell journey-shell">
          <div className="section-heading">
            <p className="eyebrow">{journey.label}</p>
            <h2 id="journey-title">{journey.title}</h2>
            <p className="lede">{journey.body}</p>
          </div>
          <Selector id="journey" label={journey.label} className="journey-tabs" items={journey.steps} active={active} onSelect={choose}>
            {({ short, title }, index) => <><span className="step-number" aria-hidden="true">{stepNumber(index)}</span><span className="step-short" aria-hidden="true">{short}</span><span className="sr-only">{title}</span></>}
          </Selector>
          <div className="journey-panels">
            {journey.steps.map(({ title, body, items }, index) => (
              <SelectionPanel key={index} id="journey" index={index} active={active} className="journey-panel">
                <m.div className="journey-copy" initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.26 }}>
                  <p className="eyebrow"><Icon name={icons[index]} size={16} /><span>{stepNumber(index)} / {stepNumber(journey.steps.length - 1)}</span></p>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                </m.div>
                <div className={'journey-media journey-media-' + index} aria-hidden="true">
                  <m.div className="journey-visual" initial={reduced ? false : { opacity: 0, scale: 0.99 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : 0.38 }}>
                    {images[index] && <img
                      src={images[index]} alt="" width={index === 4 ? 335 : 750} height={index === 4 ? 131 : 500}
                      loading="lazy" decoding="async" className="journey-photo"
                    />}
                    {index === 0 && <div className="media-pill media-products">{PRODUCTS.map(({ name }) => <span key={name}>{name}</span>)}</div>}
                    {index === 2 && <div className="media-pill"><Icon name="video" size={16} />{title}</div>}
                    {index === 4 && <div className="media-pill"><Icon name="heart" size={16} />{title}</div>}
                    {!images[index] && <div className="workflow-display">
                      <BrandMark />
                      <Icon name={icons[index]} size={39} className="workflow-symbol" />
                      <ul>{items.map((item) => <li key={item}><span className="workflow-dot" />{item}</li>)}</ul>
                    </div>}
                    <span className="image-note">{ui.concept}</span>
                  </m.div>
                </div>
              </SelectionPanel>
            ))}
          </div>
          <p className="medical-note"><Icon name="info" size={15} />{journey.note}</p>
        </div>
      </div>
    </section>
  )
}
