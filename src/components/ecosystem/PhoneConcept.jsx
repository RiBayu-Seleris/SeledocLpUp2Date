import physician from '../../assets/editorial/physician-750.webp'
import { BrandMark } from '../ui/BrandMark'
import { Icon } from '../ui/Icon'

export function PhoneConcept({ copy }) {
  return (
    <div className="concept-phone">
      <div className="concept-phone-screen">
        <div className="concept-phone-brand">
          <BrandMark />
          <span aria-hidden="true" />
        </div>
        <strong className="concept-phone-heading">{copy.consultation}</strong>
        <div className="concept-video">
          <img src={physician} width="750" height="500" alt={copy.physician} fetchPriority="high" />
          <div className="concept-wave" aria-hidden="true">
            {[8, 13, 19, 11, 17].map((size, index) => (
              <i key={size} style={{ height: size, animationDelay: index * -0.16 + 's' }} />
            ))}
          </div>
          <div className="concept-self">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="8" r="3" />
              <path d="M5 20c.4-4.6 3.2-6.8 7-6.8s6.6 2.2 7 6.8" />
            </svg>
            <span>{copy.you}</span>
          </div>
        </div>
        <div className="concept-call-controls" aria-hidden="true">
          <span><Icon name="mic" size={17} /></span>
          <span><Icon name="video" size={17} /></span>
          <span className="hang-up"><Icon name="phone" size={17} /></span>
        </div>
      </div>
    </div>
  )
}
