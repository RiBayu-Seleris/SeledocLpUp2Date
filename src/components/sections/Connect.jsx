import { useRef } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS, PRODUCTS } from '../../data/ecosystem'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { Contours } from '../ornaments/Shapes'
import { SELEDOC_LOGO } from '../ui/ProductLogo'

const PLACES = [
  [-205, 34],
  [0, -58],
  [205, 34],
]
const NEAR = [
  [-62, 34],
  [0, -66],
  [62, 34],
]

export function Connect() {
  const { connect } = useContent()
  const lang = useLang()
  const scope = useRef(null)

  useMotion(
    scope,
    (mm, q, root) => {
      mm.add(MOTION_OK, () => {
        const scrub = { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true }
        gsap.fromTo(q('[data-slide="0"]'), { xPercent: 16 }, { xPercent: -10, ease: 'none', scrollTrigger: scrub })
        gsap.fromTo(q('[data-slide="1"]'), { xPercent: -18 }, { xPercent: 10, ease: 'none', scrollTrigger: scrub })
        gsap.fromTo(q('[data-swell]'), { yPercent: -10, scaleY: 0.8 }, { yPercent: 8, scaleY: 1.25, ease: 'none', scrollTrigger: scrub })
        const merge = gsap.timeline({ scrollTrigger: { trigger: q('[data-rings]')[0], start: 'top 88%', end: 'top 42%', scrub: 0.5 } })
        q('[data-ring]').forEach((ring, i) => {
          merge.fromTo(ring, { x: PLACES[i][0], y: PLACES[i][1] }, { x: NEAR[i][0], y: NEAR[i][1], duration: 1, ease: 'power2.inOut' }, 0)
        })
        merge.from(q('[data-core]'), { autoAlpha: 0, scale: 0.6, duration: 0.36, ease: 'back.out(1.5)' }, 0.5)
        gsap.from(q('[data-step]'), { autoAlpha: 0, y: 42, stagger: 0.12, duration: 1, scrollTrigger: { trigger: q('[data-steps]')[0], start: 'top 86%', once: true } })
      })
    },
    [lang],
  )

  return (
    <section id={SECTION_IDS.connect} ref={scope} aria-labelledby="connect-title" className="connect">
      <div data-swell className="connect-waves">
        <Contours className="h-full w-full" color="#8fd6f2" opacity={0.6} />
      </div>
      <h2 id="connect-title" className="connect-title">
        {connect.title.map((line, index) => (
          <span key={line} data-slide={index}>
            {line}{' '}
          </span>
        ))}
      </h2>
      <div data-rings aria-hidden="true" className="connect-rings">
        <svg viewBox="-400 -210 800 420" fill="none">
          <defs>
            {APPS.map((key) => (
              <radialGradient key={key} id={`lens-${key}`} cx="0.5" cy="0.5" r="0.5">
                <stop offset="0.35" stopColor={PRODUCTS[key].tint} stopOpacity="0.06" />
                <stop offset="0.82" stopColor={PRODUCTS[key].tint} stopOpacity="0.3" />
                <stop offset="1" stopColor={PRODUCTS[key].tint} stopOpacity="0.78" />
              </radialGradient>
            ))}
          </defs>
          {APPS.map((key, i) => (
            <g key={key} data-ring transform={`translate(${NEAR[i][0]} ${NEAR[i][1]})`}>
              <circle r="138" fill={`url(#lens-${key})`} />
              <circle r="137" stroke="#ffffff" strokeOpacity="0.72" strokeWidth="1.4" />
              <path d="M-112 -58A126 126 0 0 1 -72 -103" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="2.6" strokeLinecap="round" />
            </g>
          ))}
        </svg>
        <div className="connect-core">
          <div data-core>
            <img src={SELEDOC_LOGO.src} alt="" width={SELEDOC_LOGO.width} height={SELEDOC_LOGO.height} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
      <ol data-steps className="shell connect-steps">
        {connect.steps.map((step) => (
          <li key={step.title} data-step>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
