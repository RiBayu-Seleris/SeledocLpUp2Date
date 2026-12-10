import { useContent } from '../../data/content'
import collaboration from '../../assets/editorial/collaboration.webp'
import { Icon } from '../ui/Icon'
import { PartnershipLink } from '../ui/PartnershipLink'

export function Business() {
  const { partners, ui } = useContent()

  return (
    <section id="partners" className="partners section-space" tabIndex={-1} aria-labelledby="partners-title">
      <div className="shell editorial-layout">
        <div className="editorial-copy">
          <p className="eyebrow">{partners.label}</p>
          <h2 id="partners-title">{partners.title}</h2>
          <p className="lede">{partners.body}</p>
          <ul className="partner-topics">{partners.topics.map((item) => <li key={item}><Icon name="building" size={15} />{item}</li>)}</ul>
          <PartnershipLink className="button button-primary">{ui.partner}<Icon name="arrowUpRight" size={16} /></PartnershipLink>
        </div>
        <figure className="editorial-photo">
          <img src={collaboration} loading="lazy" decoding="async" width="1050" height="700" alt={partners.alt} />
          <figcaption className="image-note">{ui.illustration}</figcaption>
        </figure>
      </div>
    </section>
  )
}
