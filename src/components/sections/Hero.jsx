import heroVisualMedium from '../../assets/visuals/hero-main-720.webp'
import heroVisual from '../../assets/visuals/hero-main.webp'
import { useContent } from '../../data/content'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'

export function Hero() {
  const { hero, ui } = useContent()

  return (
    <section id="top" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow" data-intro-line><span className="status-dot" />{hero.kicker}</p>
          <h1 id="hero-title"><span data-intro-line>{hero.titleLead}</span><span data-intro-line>{hero.titleAccent}</span></h1>
          <p className="lede" data-intro-line>{hero.body}</p>
          <div className="button-row" data-intro-line>
            <SmartLink href="#ecosystem" className="button button-primary">{hero.primary}<Icon name="arrowDown" size={17} /></SmartLink>
            <SmartLink href="#partners" className="button button-text">{hero.secondary}<Icon name="arrowUpRight" size={17} /></SmartLink>
          </div>
        </div>
        <figure className="hero-visual" data-world-slot="hero">
          <div className="hero-image">
            <img
              src={heroVisual}
              srcSet={`${heroVisualMedium} 720w, ${heroVisual} 867w`}
              sizes="(max-width: 879px) 90vw, (max-width: 1392px) 46vw, 640px"
              width="867"
              height="334"
              alt=""
              fetchPriority="high"
            />
          </div>
          <figcaption><span>{ui.concept}</span><span className="status"><span className="status-dot" />{ui.inDevelopment}</span></figcaption>
        </figure>
      </div>
    </section>
  )
}
