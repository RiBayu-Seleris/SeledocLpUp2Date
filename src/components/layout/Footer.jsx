import { COMPANY, useContent } from '../../data/content'
import { PRODUCTS } from '../../data/ecosystem'
import { BrandMark } from '../ui/BrandMark'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'
import { InstagramIcon, LinkedinIcon, TiktokIcon } from '../ui/SocialIcons'

const socials = { instagram: InstagramIcon, linkedin: LinkedinIcon, tiktok: TiktokIcon }

function ExternalLink({ children, ...props }) {
  return <a target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

export function Footer() {
  const { footer, nav, ui } = useContent()
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <SmartLink href="#top" aria-label={ui.backToTop}><BrandMark /></SmartLink>
            <p>{footer.tagline}</p>
            <ul className="footer-socials" aria-label={footer.social}>
              {COMPANY.socials.map(({ id, label, href }) => {
                const SocialIcon = socials[id]
                return <li key={id}><ExternalLink href={href} aria-label={label}><SocialIcon /></ExternalLink></li>
              })}
            </ul>
          </div>
          <nav aria-label="SELEDOC">
            <h2>SELEDOC</h2>
            <ul>{nav.items.map(({ href, label }) => <li key={href}><SmartLink href={href}>{label}</SmartLink></li>)}</ul>
          </nav>
          <nav aria-label={footer.ecosystem}>
            <h2>{footer.ecosystem}</h2>
            <ul>{PRODUCTS.map(({ name, url, id, icon }) => (
              <li key={id}><ExternalLink href={url} className={'footer-product ' + id}><span className="footer-tile"><img src={icon} alt="" width="14" height="14" loading="lazy" /></span>{name}<Icon name="arrowUpRight" size={13} /></ExternalLink></li>
            ))}</ul>
          </nav>
          <nav aria-label={footer.information}>
            <h2>{footer.information}</h2>
            <ul>
              <li><SmartLink href="#contact">{footer.contact}</SmartLink></li>
              <li><ExternalLink href={COMPANY.privacy}>{footer.privacy}</ExternalLink></li>
              <li><ExternalLink href={COMPANY.terms}>{footer.terms}</ExternalLink></li>
            </ul>
          </nav>
        </div>
        <div id="contact" className="footer-contact" tabIndex={-1}>
          <h2>{footer.generalContact}</h2>
          <div className="footer-contact-grid">
            <address><ExternalLink href={COMPANY.map}>{COMPANY.address}</ExternalLink></address>
            <a href={'mailto:' + COMPANY.email}>{COMPANY.email}</a>
            <a href="tel:+622178835193">{COMPANY.phone}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{COMPANY.name}</p>
          <p>© {new Date().getFullYear()} {footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
