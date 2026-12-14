import { SECTION_IDS } from '../../data/content'
import { partnershipHref } from '../../data/site.config'
import { SmartLink } from './SmartLink'

export function PartnershipLink({ children, className, onPending, fallback = `#${SECTION_IDS.contact}` }) {
  const href = partnershipHref()
  if (href) {
    return (
      <a href={href} className={className} {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  }
  if (onPending) {
    return (
      <button type="button" onClick={onPending} className={className}>
        {children}
      </button>
    )
  }
  return (
    <SmartLink href={fallback} className={className}>
      {children}
    </SmartLink>
  )
}
