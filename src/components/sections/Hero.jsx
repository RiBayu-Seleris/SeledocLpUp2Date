import { useRef } from 'react'
import photoSmall from '../../assets/design/hero/hero-photo-900.webp'
import photo from '../../assets/design/hero/hero-photo.webp'
import cardSelica from '../../assets/design/hero/card-selica.webp'
import cardSelora from '../../assets/design/hero/card-selora.webp'
import cardSelfit from '../../assets/design/hero/card-selfit.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { useMotion } from '../../hooks/useMotion'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { WaveLines } from '../ornaments/WaveLines'
import { Icon } from '../ui/Icon'
import { PartnershipLink } from '../ui/PartnershipLink'
import { SmartLink } from '../ui/SmartLink'

const CARDS = { selora: cardSelora, selfit: cardSelfit, selica: cardSelica }
const CALL_ICONS = ['mic', 'video', 'more', 'phoneEnd']

export function Hero() {
  const scope = useRef(null)
  const { hero } = useContent()

  useMotion(scope, (media, select, section) => {
    media.add(MOTION_OK, () => {
      gsap.from(select('[data-hero-text]'), {
        opacity: 0.55, y: 14, duration: 0.7, stagger: 0.1, clearProps: 'opacity,transform',
      })
      gsap.from(select('.hero-card img'), { opacity: 0, y: 12, duration: 0.7, delay: 0.12, stagger: 0.11 })
      gsap.to(select('.hero-card'), {
        y: -7,
        duration: 2.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.55,
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
      })
    })
  })

  return (
    <section id={SECTION_IDS.hero} ref={scope} aria-labelledby="hero-title" className="hero" data-ambient>
      <WaveLines hero className="hero-lines" />
      <div className="hero-layout shell">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            {hero.title.map((line, index) => <span key={index} data-hero-text>{line}{index < hero.title.length - 1 ? ' ' : ''}</span>)}
          </h1>
          <p className="lede" data-hero-text>{hero.body}</p>
          <div className="section-actions" data-hero-text>
            <SmartLink href={`#${SECTION_IDS.ecosystem}`} className="btn btn-primary">{hero.primary}</SmartLink>
            <PartnershipLink fallback={`#${SECTION_IDS.partners}`} className="btn btn-quiet">{hero.secondary}</PartnershipLink>
          </div>
        </div>
        <div className="hero-visual">
          <img
            className="hero-photo"
            src={photo}
            srcSet={`${photoSmall} 900w, ${photo} 1533w`}
            sizes="(min-width: 1440px) 870px, (min-width: 1024px) 61vw, 100vw"
            alt={hero.photoAlt}
            width="1533"
            height="1022"
            fetchPriority="high"
          />
          <svg className="hero-edge" viewBox="0 0 900 600" fill="none" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="hero-edge-blue" x1="180" y1="557" x2="900" y2="205" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0695ef" stopOpacity="0" />
                <stop offset=".45" stopColor="#0797f7" />
                <stop offset=".86" stopColor="#02cee9" />
                <stop offset="1" stopColor="#00c9f0" />
              </linearGradient>
              <linearGradient id="hero-edge-glint" x1="180" y1="557" x2="900" y2="205" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ffffff" stopOpacity="0" />
                <stop offset=".42" stopColor="#ffffff" stopOpacity=".95" />
              </linearGradient>
            </defs>
            <path d="M210 558c112 26 350 27 499-9 109-26 162-71 191-146M585 102c138-58 256-57 315 2" stroke="url(#hero-edge-blue)" strokeWidth="7" />
            <path className="edge-glint" d="M210 558c112 26 350 27 499-9 109-26 162-71 191-146" pathLength="1" />
          </svg>
          {Object.entries(CARDS).map(([app, card]) => (
            <div key={app} className={`hero-card hero-card-${app}`} aria-hidden="true">
              <img src={card} alt="" width="412" height="196" decoding="async" />
            </div>
          ))}
          <div className="hero-call" aria-hidden="true">
            <i className="hero-call-status" />
            <span className="hero-call-text"><b>{hero.call.title}</b><small>{hero.call.note}</small></span>
            <span className="hero-controls">
              {CALL_ICONS.map((icon) => <span key={icon}><Icon size={15} name={icon} strokeWidth={icon === 'more' ? 4 : 1.8} /></span>)}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
