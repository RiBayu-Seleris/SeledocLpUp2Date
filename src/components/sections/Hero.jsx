import { lazy, useLayoutEffect, useRef } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { HeroStage } from '../ecosystem/HeroStage'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'
import { SceneFrame } from '../three/SceneFrame'

const HeroNetwork = lazy(() => import('../three/HeroNetwork'))

export function Hero() {
  const { hero, products, ui } = useContent()
  const scope = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root)
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from(q('[data-hero-bg]'), { autoAlpha: 0, duration: 1.4, ease: 'power2.out' }, 0)
        .from(q('[data-hero-glow]'), { autoAlpha: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 1.6 }, 0.05)
        .from(
          q('[data-hero-phone]'),
          { autoAlpha: 0, scale: 0.84, y: 36, filter: 'blur(10px)', transformOrigin: '50% 60%', duration: 1.5, clearProps: 'filter' },
          0.12,
        )
        .from(q('[data-hero-rings]'), { autoAlpha: 0, scale: 0.92, duration: 1.4 }, 0.35)
        .from(q('[data-hero-card]'), { autoAlpha: 0, y: 22, scale: 0.94, duration: 1, stagger: 0.12 }, 0.55)
        .fromTo(
          q('[data-hero-line]'),
          { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.1, stagger: 0.1, ease: 'power2.inOut' },
          0.8,
        )
        .from(q('[data-hero-node]'), { autoAlpha: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.6, stagger: 0.1 }, 0.8)
        .from(q('[data-hero-kicker]'), { autoAlpha: 0, y: 14, duration: 0.9 }, 0.75)
        .from(q('[data-hero-word]'), { yPercent: 112, duration: 1.1, stagger: 0.06 }, 0.85)
        .from(q('[data-hero-body]'), { autoAlpha: 0, y: 16, duration: 1 }, 1.15)
        .from(q('[data-hero-cta]'), { autoAlpha: 0, y: 14, duration: 0.9, stagger: 0.1 }, 1.35)
        .from(q('[data-hero-status]'), { autoAlpha: 0, duration: 0.8 }, 1.55)
    })
    return () => mm.revert()
  }, [])

  const words = (text) =>
    text.split(' ').map((word, index) => (
      <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
        <span data-hero-word className="inline-block">
          {word}
        </span>
        {'\u00a0'}
      </span>
    ))

  return (
    <section
      id={SECTION_IDS.hero}
      ref={scope}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-[var(--nav-clear)]"
    >
      <div data-hero-bg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f3f8ff_0%,#f6f9fe_55%,#f6f9fe_100%)]" />
        <div className="absolute -top-[18%] right-[-12%] h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(22,185,226,0.22),rgba(22,185,226,0))]" />
        <div className="absolute top-[30%] -left-[18%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(10,84,171,0.12),rgba(10,84,171,0))]" />
        <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
        <SceneFrame
          className="absolute right-[-30%] bottom-0 h-[62%] w-[130%] opacity-90 sm:right-[-15%] sm:w-[110%] xl:top-[2%] xl:right-[-8%] xl:h-[96%] xl:w-[66%]"
          rootMargin="0px"
          render={({ active }) => <HeroNetwork active={active} reduced={reduced} />}
        />
      </div>

      <div className="shell grid items-center gap-12 pt-8 pb-16 sm:pt-12 lg:gap-14 xl:min-h-[calc(100svh-var(--nav-clear))] xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-4 xl:pt-2 xl:pb-12">
        <div className="relative z-10 max-w-[600px]">
          <p data-hero-kicker className="kicker">
            {hero.kicker}
          </p>
          <h1 id="hero-title" className="display-1 mt-6 text-ink">
            <span className="block">{words(hero.titleLead)}</span>
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-hero-word className="inline-block">
                <span className="text-gradient">{hero.titleAccent}</span>
              </span>
            </span>
          </h1>
          <p data-hero-body className="lede mt-6 max-w-[540px]">
            {hero.body}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <span data-hero-cta className="block">
              <SmartLink href={`#${SECTION_IDS.ecosystem}`} className="btn btn-primary w-full sm:w-auto">
                {hero.primary}
                <Icon name="arrowRight" size={18} className="btn-arrow" />
              </SmartLink>
            </span>
            <span data-hero-cta className="block">
              <SmartLink href={`#${SECTION_IDS.partners}`} className="btn btn-ghost w-full sm:w-auto">
                {hero.secondary}
              </SmartLink>
            </span>
          </div>
          <p data-hero-status className="mt-8 flex items-center gap-2.5 text-[13px] font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="status-ping absolute inset-0 rounded-full bg-[#f2a93b]" />
              <span className="relative h-2 w-2 rounded-full bg-[#f2a93b]" />
            </span>
            {hero.status}
          </p>
        </div>

        <div className="relative z-0 mx-auto w-full max-w-[720px]">
          <HeroStage copy={hero} products={products} conceptLabel={ui.concept} reduced={reduced} />
        </div>
      </div>
    </section>
  )
}
