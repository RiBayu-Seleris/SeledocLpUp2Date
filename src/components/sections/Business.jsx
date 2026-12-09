import { useContent } from '../../data/content'
import { Icon } from '../ui/Icon'
import { PartnershipLink } from '../ui/PartnershipLink'

export function Business() {
  const { business } = useContent()

  return (
    <section id="partners" className="business section-space" aria-labelledby="partners-title" tabIndex={-1}>
      <div className="shell business-layout">
        <div className="business-copy" data-aos="fade-up">
          <p className="eyebrow">{business.kicker}</p>
          <h2 id="partners-title">{business.title}</h2>
          <p className="lede">{business.body}</p>
          <PartnershipLink className="button button-light">{business.cta}<Icon name="arrowUpRight" size={17} /></PartnershipLink>
        </div>
        <ul className="business-list">
          {business.topics.map(({ title, body, icon }) => (
            <li key={title}>
              <span className="business-icon"><Icon name={icon} size={20} /></span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
