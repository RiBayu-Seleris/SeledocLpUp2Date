import { useRef } from 'react'
import cross from '../../assets/glass/cross.webp'
import clinicSmall from '../../assets/photos/clinic-1100.webp'
import clinic from '../../assets/photos/clinic-1738.webp'
import doctorSmall from '../../assets/photos/clinic-doctor-1100.webp'
import doctor from '../../assets/photos/clinic-doctor-1738.webp'
import lifestyle from '../../assets/photos/lifestyle.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS } from '../../data/ecosystem'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { Ribbon } from '../ornaments/Ribbon'
import { ProductLogo } from '../ui/ProductLogo'
import { SmartLink } from '../ui/SmartLink'

const SIZES = '(min-width: 1024px) 78vw, 190vw'
let introPlayed = false

export function Hero() {
  const { hero } = useContent()
  const lang = useLang()
  const scope = useRef(null)

  useMotion(
    scope,
    (mm, q, root) => {
      mm.add(MOTION_OK, () => {
        const lens = q('[data-lens]')[0]
        if (!introPlayed) {
          const iris = { r: 25 }
          const open = () => {
            lens.style.clipPath = iris.r >= 150 ? '' : `circle(${iris.r.toFixed(1)}% at var(--iris))`
          }
          open()
          const intro = gsap.timeline({
            defaults: { ease: 'expo.out', duration: 1.2 },
            onComplete() {
              introPlayed = true
            },
          })
          intro
            .from(q('[data-ribbon]'), { autoAlpha: 0, xPercent: -14, duration: 1.8, ease: 'power3.out' }, 0)
            .from(q('[data-line]'), { yPercent: 108, stagger: 0.12 }, 0.1)
            .from(q('[data-rise]'), { autoAlpha: 0, y: 18, stagger: 0.09, duration: 0.9 }, 0.5)
            .to(iris, { r: 150, duration: 1.8, ease: 'power3.inOut', onUpdate: open }, 0.2)
            .from(q('[data-photo]'), { scale: 1.14, duration: 2.2, ease: 'power3.out' }, 0)
            .from(q('[data-pop]'), { autoAlpha: 0, scale: 0.6, stagger: 0.14, duration: 1 }, 1.1)
            .from(q('[data-app]'), { autoAlpha: 0, x: -18, stagger: 0.08, duration: 0.8 }, 1)
        }
        const scrub = { trigger: root, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to(q('[data-drift]'), { yPercent: 7, ease: 'none', scrollTrigger: scrub })
        gsap.to(q('[data-ribbon-drift]'), { yPercent: 12, ease: 'none', scrollTrigger: scrub })
        gsap.to(q('[data-life]'), { y: -70, ease: 'none', scrollTrigger: scrub })
        gsap.to(q('[data-cross]'), { y: -150, rotate: 24, ease: 'none', scrollTrigger: scrub })
        return () => {
          lens.style.clipPath = ''
        }
      })
    },
    [lang],
  )

  return (
    <section id={SECTION_IDS.hero} ref={scope} aria-labelledby="hero-title" className="hero">
      <div className="shell hero-head">
        <h1 id="hero-title" key={lang} className="hero-title">
          {hero.title.map((line) => (
            <span key={line} className="hero-line">
              <span data-line>{line} </span>
            </span>
          ))}
        </h1>
        <div className="hero-aside">
          <p data-rise className="lede">
            {hero.body}
          </p>
          <div data-rise className="hero-actions">
            <SmartLink href={`#${SECTION_IDS.ecosystem}`} className="btn btn-primary">
              {hero.primary}
            </SmartLink>
            <SmartLink href={`#${SECTION_IDS.partners}`} className="btn btn-quiet">
              {hero.secondary}
            </SmartLink>
          </div>
        </div>
      </div>

      <div className="hero-stage">
        <div data-ribbon-drift className="hero-ribbon">
          <div data-ribbon className="h-full">
            <Ribbon className="h-full w-full" />
          </div>
        </div>
        <div data-lens className="hero-lens">
          <div className="hero-lens-window">
            <div data-drift className="hero-fill">
              <img
                data-photo
                src={clinic}
                srcSet={`${clinicSmall} 1100w, ${clinic} 1738w`}
                sizes={SIZES}
                width={1738}
                height={905}
                alt={hero.photoAlt}
                fetchPriority="high"
                decoding="async"
                className="hero-photo"
              />
            </div>
          </div>
          <div data-drift className="hero-fill">
            <img
              data-photo
              src={doctor}
              srcSet={`${doctorSmall} 1100w, ${doctor} 1738w`}
              sizes={SIZES}
              width={1738}
              height={905}
              alt=""
              decoding="async"
              className="hero-photo"
            />
          </div>
        </div>

        <div data-cross className="hero-cross">
          <img data-pop src={cross} alt="" width={326} height={312} className="float-slow block h-auto w-full" />
        </div>

        <div data-life className="hero-life">
          <div data-pop className="h-full w-full">
            <img src={lifestyle} alt={hero.lifestyleAlt} width={620} height={563} decoding="async" />
          </div>
        </div>

        <div className="hero-apps">
          <p data-app>{hero.under}</p>
          <ul>
            {APPS.map((key) => (
              <li key={key} data-app>
                <SmartLink href={`#app-${key}`}>
                  <ProductLogo product={key} size={27} />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
