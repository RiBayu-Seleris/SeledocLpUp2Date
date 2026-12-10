import { SECTION_IDS } from '../../data/content'
import { partnershipHref } from '../../data/site.config'
import { SmartLink } from './SmartLink'

export function PartnershipLink({ children, className, onPending }) {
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
    <SmartLink href={`#${SECTION_IDS.contact}`} className={className}>
      {children}
    </SmartLink>
  )
}
