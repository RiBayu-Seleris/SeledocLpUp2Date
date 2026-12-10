import { useContent } from '../../data/content'
import atHome from '../../assets/editorial/at-home.webp'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'

export function Individuals() {
  const { individuals, ui } = useContent()

  return (
    <section id="individuals" className="individuals section-space" tabIndex={-1} aria-labelledby="individuals-title">
      <div className="shell editorial-layout">
        <figure className="editorial-photo">
          <img src={atHome} loading="lazy" decoding="async" width="1050" height="700" alt={individuals.alt} />
          <figcaption className="image-note">{ui.illustration}</figcaption>
        </figure>
        <div className="editorial-copy">
          <p className="eyebrow">{individuals.label}</p>
          <h2 id="individuals-title">{individuals.title}</h2>
          <p className="lede">{individuals.body}</p>
          <ul>{individuals.points.map((point) => <li key={point}><Icon name="check" size={17} />{point}</li>)}</ul>
          <SmartLink className="text-link" href="#services">{ui.primary}<Icon name="arrowUpRight" size={16} /></SmartLink>
        </div>
      </div>
    </section>
  )
}
