import { useRef } from 'react'
import head from '../../assets/photos/hero-head.webp'
import photoSmall from '../../assets/photos/hero-1032.webp'
import photo from '../../assets/photos/hero-1754.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS, PRODUCTS } from '../../data/ecosystem'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { HeroLensClip, HeroOutline, HeroWaves } from '../ornaments/HeroShapes'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'

const CALL_ICONS = {
  mic: ['M12 14.6a3 3 0 0 0 3-3V6.5a3 3 0 1 0-6 0v5.1a3 3 0 0 0 3 3Z', 'M6.4 11.6a5.6 5.6 0 0 0 11.2 0', 'M12 17.2v3.3', 'M9.2 20.5h5.6'],
  video: ['M5.4 6.4h8a2 2 0 0 1 2 2v7.2a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V8.4a2 2 0 0 1 2-2Z', 'm15.4 10.6 5.2-3v8.8l-5.2-3'],
}
const HANG_UP =
  'M12 9.1c-3.1 0-6 .9-8.2 2.6-.9.7-1.3 1.8-1.1 2.9l.3 1.4c.2.8 1 1.3 1.8 1.1l2.7-.8c.6-.2 1-.7 1.1-1.4l.1-1.5c1.1-.3 2.2-.4 3.3-.4s2.2.1 3.3.4l.1 1.5c.1.7.5 1.2 1.1 1.4l2.7.8c.8.2 1.6-.3 1.8-1.1l.3-1.4c.2-1.1-.2-2.2-1.1-2.9C18 10 15.1 9.1 12 9.1Z'
const DRIFT = { selica: -34, selora: -62, selfit: -46 }
let introPlayed = false

function Tag({ lines }) {
  return lines.map((line) => (
    <span key={line} className="hero-tag-line">
      {line}{' '}
    </span>
  ))
}

function CallBar({ call }) {
  return (
    <div className="hero-call">
      <span className="hero-call-dot" />
      <span className="hero-call-text">
        <strong>{call.title}</strong>
        <span>{call.note}</span>
      </span>
      <span className="hero-call-tools">
        {Object.entries(CALL_ICONS).map(([name, paths]) => (
          <i key={name}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {paths.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
          </i>
        ))}
        <i>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="5.6" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="18.4" cy="12" r="2" />
          </svg>
        </i>
        <i data-end>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={HANG_UP} />
          </svg>
        </i>
      </span>
    </div>
  )
}

export function Hero() {
  const { hero, apps } = useContent()
  const lang = useLang()
  const scope = useRef(null)

  useMotion(
    scope,
    (mm, q, root) => {
      mm.add(MOTION_OK, () => {
        const lens = q('[data-lens]')[0]
        if (!introPlayed) {
          const iris = { r: 27 }
          const open = () => {
            lens.style.clipPath = iris.r >= 108 ? '' : `circle(${iris.r.toFixed(1)}% at 36% 34%)`
          }
          open()
          const intro = gsap.timeline({
            defaults: { ease: 'expo.out', duration: 1.2 },
            onComplete() {
              introPlayed = true
            },
          })
          intro
            .from(q('[data-wave]'), { autoAlpha: 0, scale: 0.86, rotate: -5, svgOrigin: '1090 560', stagger: 0.12, duration: 1.7, ease: 'power3.out' }, 0)
            .from(q('[data-line]'), { yPercent: 112, stagger: 0.12 }, 0.08)
            .from(q('[data-rise]'), { autoAlpha: 0, y: 18, stagger: 0.08, duration: 0.9 }, 0.3)
            .to(iris, { r: 108, duration: 1.6, ease: 'power3.inOut', onUpdate: open }, 0.2)
            .from(q('[data-pop]'), { autoAlpha: 0, y: 26, scale: 0.72, stagger: 0.13, duration: 1, ease: 'back.out(1.5)' }, 0.95)
            .from(q('[data-call]'), { autoAlpha: 0, y: 34, duration: 1 }, 0.8)
        }
        const scrub = { trigger: root, start: 'top top', end: 'bottom top', scrub: true }
        q('[data-drift]').forEach((node) => gsap.to(node, { y: Number(node.dataset.drift), ease: 'none', scrollTrigger: scrub }))
        return () => {
          lens.style.clipPath = ''
        }
      })
    },
    [lang],
  )

  return (
    <section id={SECTION_IDS.hero} ref={scope} aria-labelledby="hero-title" className="hero">
      <HeroLensClip />
      <div className="shell hero-body">
        <div className="hero-copy">
          <p data-rise className="hero-eyebrow">
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" key={lang} className="hero-title">
            {hero.title.map((line) => (
              <span key={line} className="hero-line">
                <span data-line>{line} </span>
              </span>
            ))}
          </h1>
          <p data-rise className="lede hero-lede">
            {hero.body}
          </p>
          <div data-rise className="hero-actions">
            <SmartLink href={`#${SECTION_IDS.ecosystem}`} className="btn btn-bright">
              {hero.primary}
              <Icon name="arrowRight" size={19} strokeWidth={1.9} />
            </SmartLink>
            <SmartLink href={`#${SECTION_IDS.partners}`} className="btn btn-soft">
              {hero.secondary}
            </SmartLink>
          </div>
        </div>

        <div className="hero-stage">
          <HeroWaves />
          <div data-lens className="hero-lens">
            <div className="hero-window">
              <img
                src={photo}
                srcSet={`${photoSmall} 1032w, ${photo} 1754w`}
                sizes="(min-width: 1024px) 62vw, 104vw"
                width={1754}
                height={1318}
                alt={hero.photoAlt}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <HeroOutline />
            <img src={head} alt="" width={480} height={320} decoding="async" className="hero-head" />
          </div>
          {APPS.map((key) => (
            <div key={key} data-drift={DRIFT[key]} data-app={key} aria-hidden="true" className="hero-card">
              <div data-pop>
                <div className="hero-card-face">
                  <img src={PRODUCTS[key].icon} alt="" width={96} height={96} decoding="async" />
                  <div>
                    <strong>{PRODUCTS[key].name}</strong>
                    <p>
                      <Tag lines={apps[key].tag} />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div data-drift="-18" aria-hidden="true" className="hero-call-slot">
            <div data-call>
              <CallBar call={hero.call} />
            </div>
          </div>
        </div>

        <ul className="hero-apps">
          {APPS.map((key) => (
            <li key={key} data-rise>
              <SmartLink href={`#app-${key}`} data-app={key} className="hero-app">
                <span className="hero-app-name">
                  <img src={PRODUCTS[key].icon} alt="" width={96} height={96} decoding="async" />
                  {PRODUCTS[key].name}
                </span>
                <span className="hero-app-tag">
                  <Tag lines={apps[key].tag} />
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
