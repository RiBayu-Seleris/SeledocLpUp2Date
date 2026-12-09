import { m } from 'framer-motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { useContent } from '../../data/content'
import { PRODUCTS } from '../../data/ecosystem'
import { gsap, ScrollTrigger } from '../../experience/motion'
import { useActiveSection } from '../../hooks/useActiveSection'
import { SmartLink } from '../ui/SmartLink'

const PRODUCT_IDS = PRODUCTS.map(({ id }) => `app-${id}`)
const OPEN = 'inset(0% 0% 0% 0%)'
const ENTER = [
  { clipPath: 'inset(100% 0% 0% 0%)', xPercent: 0, yPercent: 13, scale: 1.08 },
  { clipPath: 'inset(0% 100% 0% 0%)', xPercent: -14, yPercent: 3, scale: 1.06 },
]

function ProductImage({ product, concept, className }) {
  const { image, width, height } = product
  return (
    <figure className={className}>
      <img src={image} width={width} height={height} alt="" loading="lazy" decoding="async" />
      <figcaption>{concept}</figcaption>
    </figure>
  )
}

export function Intelligence({ reduced }) {
  const { intelligence, products, ui } = useContent()
  const showcase = useRef(null)
  const [active, setActive] = useState(0)
  const [cinematic, setCinematic] = useState(false)
  const section = useActiveSection(PRODUCT_IDS, !cinematic)
  const current = cinematic ? PRODUCT_IDS[active] : section

  useLayoutEffect(() => {
    if (reduced) return
    const root = showcase.current
    const motion = gsap.matchMedia()
    motion.add('(min-width: 48rem) and (min-height: 640px)', () => {
      setCinematic(true)
      const slides = Array.from(root.querySelectorAll('.keynote-slide'))
      const steps = Array.from(root.querySelectorAll('.keynote-step'))
      const stage = root.querySelector('.keynote-stage')
      const planes = slides.map((slide) => slide.querySelector('.keynote-plane'))
      const accents = slides.map((slide) => slide.querySelector('.keynote-accent'))
      const ending = { progress: 0 }
      const timeline = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
      let shown = 0

      // A single scrubbed timeline keeps the previous layer underneath the reveal
      // and rewinds the same composition when direction changes mid-transition.
      timeline.to(ending, { progress: 1, duration: steps.length }, 0)
      ENTER.forEach(({ clipPath, ...entry }, index) => {
        const start = index + 0.83
        const duration = 0.39
        const next = index + 1
        timeline
          .fromTo(slides[next], { clipPath }, { clipPath: OPEN, duration }, start)
          .fromTo(planes[next], entry, { xPercent: 0, yPercent: 0, scale: 1, duration }, start)
          .fromTo(accents[next], { xPercent: -11, scale: 1.08 }, { xPercent: 0, scale: 1, duration }, start)
          .fromTo(planes[index], { xPercent: 0, yPercent: 0, scale: 1 }, {
            xPercent: index === 0 ? 7 : -5, yPercent: index === 0 ? -4 : 2, scale: 0.96, duration,
            immediateRender: false,
          }, start)
      })

      function sync({ progress }) {
        timeline.progress(progress)
        const index = Math.min(steps.length - 1, Math.floor(progress * steps.length))
        if (index === shown) return
        shown = index
        setActive(index)
        stage.dataset.product = PRODUCTS[index].id
      }

      const track = ScrollTrigger.create({
        trigger: root.querySelector('.keynote-track'),
        start: 'top 52%', end: 'bottom 52%',
        onUpdate: sync,
        onRefresh: sync,
      })
      steps.forEach((step) => {
        gsap.fromTo(step.querySelector('h3'), { clipPath: 'inset(0 0 24% 0)', y: 18 }, {
          clipPath: 'inset(0 0 0% 0)', y: 0, ease: 'none',
          scrollTrigger: { trigger: step, start: 'top 86%', end: 'center 63%', scrub: true },
        })
      })
      sync(track)
      return () => {
        delete stage.dataset.product
        setCinematic(false)
        setActive(0)
      }
    })
    return () => motion.revert()
  }, [reduced])

  return (
    <section ref={showcase} id="intelligence" className="keynote section-space" aria-labelledby="showcase-title" tabIndex={-1}>
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow">{intelligence.kicker}</p>
          <h2 id="showcase-title">{intelligence.title}</h2>
        </div>
        <div className="keynote-track">
          <div className="keynote-rail">
            <nav aria-label={intelligence.kicker} className="keynote-nav">
              {PRODUCTS.map(({ id, name }) => (
                <SmartLink key={id} href={`#app-${id}`} aria-current={current === `app-${id}` ? 'location' : undefined}>
                  <m.span whileHover={{ y: -2 }}>{name}</m.span>
                </SmartLink>
              ))}
            </nav>
            <div className="keynote-stage" aria-hidden="true" data-product={PRODUCTS[0].id}>
              <div className="keynote-window">
                {PRODUCTS.map((product) => (
                  <div key={product.id} className="keynote-slide" data-product={product.id}>
                    <div className="keynote-accent" />
                    <ProductImage product={product} concept={ui.concept} className="keynote-plane" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            {PRODUCTS.map((product) => (
              <article id={`app-${product.id}`} className="keynote-step" key={product.id} data-product={product.id} aria-labelledby={`${product.id}-title`} tabIndex={-1}>
                <div>
                  <p className="eyebrow"><span className="node-dot" />{products[product.id].positioning}</p>
                  <h3 id={`${product.id}-title`}>{product.name}</h3>
                  <p className="lede">{products[product.id].body}</p>
                </div>
                <ProductImage product={product} concept={ui.concept} className="keynote-inline" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
