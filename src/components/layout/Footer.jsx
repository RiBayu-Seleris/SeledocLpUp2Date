import playStoreBadge from '../../assets/footer/playstore-badge.png'
import { useContent } from '../../data/content'
import { Icon } from '../ui/Icon'
import { SELEDOC_LOGO } from '../ui/ProductLogo'
import { InstagramIcon, LinkedinIcon, TiktokIcon } from '../ui/SocialIcons'

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
  tiktok: TiktokIcon,
}

const FOCUS = 'rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal'
const HEADING_CLASS = 'text-[24px] font-medium text-ink lg:text-[20px] xl:text-[22px]'
const ICON_LINK_CLASS = `flex w-fit items-center gap-2 pt-3.5 text-[16px] whitespace-nowrap text-muted transition-colors duration-200 hover:text-ink xl:gap-2.5 xl:pt-4 xl:text-[18px] ${FOCUS}`
const ACCENT_LINK = `text-royal transition-colors duration-200 hover:text-deep ${FOCUS}`
const LABEL_CLASS = 'text-[14px] font-medium text-[#475569] xl:text-[16px]'
const VALUE_CLASS = 'w-fit -my-[3px] py-[3px] text-[14px] xl:text-[16px]'
const GRID_CLASS = 'lg:grid-cols-[210px_258px_max-content_200px] xl:grid-cols-[320px_300px_max-content_200px]'
const COMPANY_TILE_CLASS =
  'flex size-[26px] shrink-0 items-center justify-center rounded-[7px] bg-[#F3F4F6] text-[#6B7280] xl:size-[30px] xl:rounded-lg'
const PRODUCT_ICON_BASE = `${import.meta.env.BASE_URL}product-icons/`

const COMPANY_ICON_PATHS = [
  ['M4 20h16', 'M6 20V5.5A1.5 1.5 0 0 1 7.5 4h6A1.5 1.5 0 0 1 15 5.5V20', 'M15 9h2.5A1.5 1.5 0 0 1 19 10.5V20', 'M9 8h3', 'M9 11.5h3', 'M9 15h3'],
  ['M14 3H7.5A1.5 1.5 0 0 0 6 4.5v15A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V7z', 'M14 3v4h4', 'M9 12h6', 'M9 15.5h6', 'M9 8.5h2'],
  ['M12 3l7 3v5.5c0 4.2-2.9 7.9-7 9.5-4.1-1.6-7-5.3-7-9.5V6z', 'M9 12l2 2 4-4'],
  ['M7 11h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z', 'M8 11V8a4 4 0 0 1 8 0v3', 'M12 15v2'],
]

export function Footer() {
  const { footer, ui } = useContent()
  const productHalf = Math.ceil(footer.products.length / 2)
  const productColumns = [footer.products.slice(0, productHalf), footer.products.slice(productHalf)]

  return (
    <div className="flow-root bg-white">
      <footer className="footer-seleris mx-auto mt-20 h-auto w-full max-w-[1440px] px-8">
        <div className="relative h-auto w-full">
          <div className={`flex h-auto w-full flex-col lg:grid lg:items-start lg:justify-between ${GRID_CLASS}`}>
            <div className="order-1 flex w-full flex-col">
              <div className="flex h-auto w-full flex-row gap-x-4 md:gap-x-6 lg:flex-col">
                <div className="flex h-full w-full items-center justify-center md:w-[60%] lg:w-full lg:items-start lg:justify-start">
                  <img
                    src={SELEDOC_LOGO.src}
                    width={SELEDOC_LOGO.width}
                    height={SELEDOC_LOGO.height}
                    alt={ui.logoAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-[75%] w-full object-contain object-left md:h-[64px] lg:h-[60px]"
                  />
                </div>
                <div className="flex h-auto w-full items-center justify-center lg:mt-4 lg:items-start lg:justify-start">
                  <p className="leading-tight font-normal text-ink md:text-[28px] lg:text-[22px] lg:leading-snug xl:text-[18px]">
                    {footer.legalName}
                  </p>
                </div>
              </div>
              <div className="mt-4 h-auto w-full">
                <p className="text-justify text-base text-muted lg:text-left xl:text-[18px]">{footer.tagline}</p>
              </div>
              <ul className="mt-4 flex h-auto w-full flex-row justify-start gap-x-3">
                {footer.socials.map((social) => {
                  const SocialIcon = SOCIAL_ICONS[social.id]
                  return (
                    <li key={social.id} className="h-[30px] w-auto text-ink">
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className={`block h-full transition-colors duration-200 hover:text-royal ${FOCUS}`}
                      >
                        <SocialIcon className="h-full w-full" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>

            <nav aria-label={footer.labels.products} className="order-2 mt-8 flex flex-col lg:mt-0">
              <p className={HEADING_CLASS}>{footer.labels.products}</p>
              <div className="flex gap-x-7 sm:gap-x-10 lg:gap-x-8 xl:gap-x-10">
                {productColumns.map((column, columnIndex) => (
                  <div key={columnIndex} className="flex flex-col">
                    {column.map((product) => (
                      <a key={product.label} href={product.href ?? undefined} target="_blank" rel="noopener noreferrer" className={product.href ? ICON_LINK_CLASS : `${ICON_LINK_CLASS} pointer-events-none`}>
                        <span
                          className="flex size-[26px] shrink-0 items-center justify-center rounded-[7px] xl:size-[30px] xl:rounded-lg"
                          style={{ backgroundColor: `${product.color}1A` }}
                        >
                          <img
                            src={`${PRODUCT_ICON_BASE}${product.icon}`}
                            width={96}
                            height={96}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="size-[18px] object-contain xl:size-5"
                          />
                        </span>
                        {product.label}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </nav>

            <nav aria-label={footer.labels.company} className="order-3 mt-8 flex flex-col lg:mt-0">
              <p className={HEADING_CLASS}>{footer.labels.company}</p>
              {footer.companyLinks.map((link, index) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={ICON_LINK_CLASS}>
                  <span className={COMPANY_TILE_CLASS}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="size-4 xl:size-[18px]"
                    >
                      {(COMPANY_ICON_PATHS[index] ?? []).map((d) => (
                        <path key={d} d={d} />
                      ))}
                    </svg>
                  </span>
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="order-5 mt-10 flex flex-col lg:order-4 lg:mt-0">
              <p className={`pb-0 ${HEADING_CLASS}`}>{footer.labels.getTheApp}</p>
              <div className="flex flex-row gap-10 lg:flex-col lg:gap-0">
                <a
                  href={footer.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-full w-auto items-center justify-center md:justify-start ${FOCUS}`}
                >
                  <img
                    src={playStoreBadge}
                    width={178}
                    height={53}
                    alt={footer.labels.playStoreAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-auto object-contain object-center sm:h-[100px] sm:w-[100px] md:w-[200px]"
                  />
                </a>
              </div>
            </div>

            <div className="order-4 mt-8 border-t border-line pt-6 lg:order-5 lg:col-span-4 lg:mt-12 lg:grid lg:grid-cols-subgrid lg:items-start lg:gap-y-4 lg:py-8">
              <p className={`lg:col-span-4 ${HEADING_CLASS}`}>{footer.labels.stayConnected}</p>
              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5 lg:contents">
                {footer.offices.map((office) => (
                  <address key={office.name} className="flex flex-col gap-1 not-italic">
                    <p className={LABEL_CLASS}>{office.name}</p>
                    <a href={office.map} target="_blank" rel="noopener noreferrer" className={`${VALUE_CLASS} ${ACCENT_LINK}`}>
                      {office.address}
                    </a>
                  </address>
                ))}
                <div className="flex flex-col gap-1">
                  <p className={LABEL_CLASS}>{footer.labels.phone}</p>
                  <a href={footer.phone.href} className={`${VALUE_CLASS} whitespace-nowrap ${ACCENT_LINK}`}>
                    {footer.phone.label}
                  </a>
                </div>
                <div className="flex flex-col gap-1">
                  <p className={LABEL_CLASS}>{footer.labels.email}</p>
                  <a href={footer.email.href} className={`${VALUE_CLASS} ${ACCENT_LINK}`}>
                    {footer.email.label}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="mt-5 h-px w-full rounded-full bg-line lg:mt-0" />

          <div className="flex w-full flex-col items-center justify-center gap-y-2 pt-4 pb-6 text-center">
            <p className="mb-3 flex max-w-[1024px] items-start justify-center gap-2 rounded-[12px] bg-frost px-4 py-2.5 text-[14px] leading-[1.5] font-medium text-ink xl:text-[15px]">
              <Icon name="info" size={17} strokeWidth={2} className="mt-[2px] shrink-0 text-royal" />
              {footer.disclaimer}
            </p>
            <p className="text-[16px] font-normal text-ink lg:text-[18px] xl:text-[20px]">{footer.legalName}</p>
            <p className="text-[12px] font-normal text-muted lg:text-[14px] xl:text-[16px]">{footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
