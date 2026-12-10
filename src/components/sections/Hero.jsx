import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'
import { useContent } from '../../data/content'
import { HeroStage } from '../ecosystem/HeroStage'
import { Icon } from '../ui/Icon'
import { RevealWords } from '../ui/RevealWords'
import { SmartLink } from '../ui/SmartLink'

export function Hero({ reduced }) {
  const { ecosystem, hero, ui } = useContent()
  const section = useRef(null)

  useLayoutEffect(() => {
    if (reduced || section.current.getBoundingClientRect().bottom < 0) return
    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-intro-phone]', { opacity: 0, y: 22, duration: 0.52 })
        .from('[data-intro-card]', { opacity: 0, y: 10, stagger: 0.07, duration: 0.34 }, '-=0.24')
        .from('[data-intro-route]', { opacity: 0, duration: 0.32 }, '-=0.10')
        .from('.hero-intro .eyebrow', { opacity: 0, y: 6, duration: 0.24 }, '-=0.16')
        .from('.hero-intro .reveal-word', { opacity: 0, y: 13, stagger: 0.032, duration: 0.32 }, '-=0.14')
        .from('.hero-intro .lede', { opacity: 0, y: 8, duration: 0.28 }, '-=0.17')
        .from('.hero-intro .button-row', { opacity: 0, y: 8, duration: 0.27 }, '-=0.12')
    }, section)
    return () => context.revert()
  }, [reduced])

  return (
    <section ref={section} id="top" className="hero" tabIndex={-1} aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-intro">
          <p className="eyebrow"><Icon name="plus" size={15} />{hero.label}</p>
          <h1 id="hero-title" aria-label={hero.lead + ' ' + hero.accent}>
            <span className="hero-lead"><RevealWords>{hero.lead}</RevealWords></span>
            <span className="hero-accent"><RevealWords>{hero.accent}</RevealWords></span>
          </h1>
          <p className="lede">{hero.body}</p>
          <div className="button-row">
            <SmartLink className="button button-primary" href="#how-it-works">{ui.primary}<Icon name="arrowUpRight" size={17} /></SmartLink>
            <SmartLink className="button button-secondary" href="#partners">{ui.partner}</SmartLink>
          </div>
        </div>
        <HeroStage copy={hero} ecosystem={ecosystem} concept={ui.concept} reduced={reduced} />
      </div>
    </section>
  )
}
