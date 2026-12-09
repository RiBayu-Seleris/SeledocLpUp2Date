import logo from '../../assets/footer/seleris-logo.webp'
import playstore from '../../assets/footer/seleris-playstore.png'
import { useContent } from '../../data/content'
import { InstagramIcon, LinkedinIcon, TiktokIcon } from '../ui/SocialIcons'

const SOCIAL_ICONS = { instagram: InstagramIcon, linkedin: LinkedinIcon, tiktok: TiktokIcon }
const PRODUCT_ICONS = `${import.meta.env.BASE_URL}product-icons/`
const COMPANY_PATHS = [
  ['M4 20h16', 'M6 20V5.5A1.5 1.5 0 0 1 7.5 4h6A1.5 1.5 0 0 1 15 5.5V20', 'M15 9h2.5A1.5 1.5 0 0 1 19 10.5V20', 'M9 8h3', 'M9 11.5h3', 'M9 15h3'],
  ['M14 3H7.5A1.5 1.5 0 0 0 6 4.5v15A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V7z', 'M14 3v4h4', 'M9 12h6', 'M9 15.5h6', 'M9 8.5h2'],
  ['M12 3l7 3v5.5c0 4.2-2.9 7.9-7 9.5-4.1-1.6-7-5.3-7-9.5V6z', 'M9 12l2 2 4-4'],
  ['M7 11h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z', 'M8 11V8a4 4 0 0 1 8 0v3', 'M12 15v2'],
]

function ExternalLink({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

function FooterProduct({ product }) {
  const { href, label, color, icon } = product
  const content = (
    <>
      <span className="corporate-tile" style={{ backgroundColor: color + '1A' }}>
        <img src={PRODUCT_ICONS + icon} width="18" height="18" alt="" loading="lazy" decoding="async" />
      </span>
      <span>{label}</span>
    </>
  )
  return href
    ? <a className="corporate-item" href={href}>{content}</a>
    : <span className="corporate-item">{content}</span>
}

export function Footer() {
  const { footer } = useContent()
  const { companyLinks, labels, legalName, offices, phone, email, socials, products } = footer
  const split = Math.ceil(products.length / 2)
  const columns = [products.slice(0, split), products.slice(split)]

  return (
    <div className="corporate-footer-region">
      <footer className="corporate-footer">
        <div className="corporate-footer-grid">
          <div className="corporate-brand">
            <div className="corporate-brand-header">
              <div className="corporate-logo">
                <img src={logo} width="780" height="250" alt="Seleris" loading="lazy" decoding="async" />
              </div>
              <p>{legalName}</p>
            </div>
            <p className="corporate-tagline">{footer.tagline}</p>
            <ul className="corporate-socials">
              {socials.map(({ id, label, href }) => {
                const SocialIcon = SOCIAL_ICONS[id]
                return <li key={id}><ExternalLink href={href} aria-label={label}><SocialIcon /></ExternalLink></li>
              })}
            </ul>
          </div>

          <nav className="corporate-products" aria-label={labels.products}>
            <h2>{labels.products}</h2>
            <div className="corporate-product-columns">
              {columns.map((column) => (
                <ul key={column[0].label}>
                  {column.map((product) => <li key={product.label}><FooterProduct product={product} /></li>)}
                </ul>
              ))}
            </div>
          </nav>

          <nav className="corporate-company" aria-label={labels.company}>
            <h2>{labels.company}</h2>
            <ul>
              {companyLinks.map(({ label, href }, index) => (
                <li key={href}>
                  <a className="corporate-item" href={href}>
                    <span className="corporate-tile corporate-company-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {COMPANY_PATHS[index].map((path) => <path key={path} d={path} />)}
                      </svg>
                    </span>
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="corporate-contact">
            <h2>{labels.stayConnected}</h2>
            <div className="corporate-contact-grid">
              {offices.map(({ name, address, map }) => (
                <address className="corporate-contact-item" key={name}>
                  <p>{name}</p>
                  <ExternalLink href={map}>{address}</ExternalLink>
                </address>
              ))}
              <div className="corporate-contact-item">
                <p>{labels.phone}</p>
                <a className="corporate-phone" href={phone.href}>{phone.label}</a>
              </div>
              <div className="corporate-contact-item">
                <p>{labels.email}</p>
                <a href={email.href}>{email.label}</a>
              </div>
            </div>
          </div>

          <div className="corporate-app">
            <h2>{labels.getApp}</h2>
            <ExternalLink href="https://play.google.com/store/search?q=blooxia&c=apps&hl=id" className="corporate-store">
              <img src={playstore} width="178" height="53" alt="Google Play" loading="lazy" decoding="async" />
            </ExternalLink>
          </div>
        </div>
        <div className="corporate-footer-bottom">
          <p>{legalName}</p>
          <p>{footer.copyright}</p>
        </div>
      </footer>
    </div>
  )
}
