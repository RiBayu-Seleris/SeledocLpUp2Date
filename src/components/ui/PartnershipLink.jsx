import { partnershipHref } from '../../data/site.config'
import { SmartLink } from './SmartLink'

export function PartnershipLink({ children, className }) {
  const href = partnershipHref()
  if (!href) return <SmartLink href="#contact" className={className}>{children}</SmartLink>

  return (
    <a href={href} className={className} {...(href.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}
