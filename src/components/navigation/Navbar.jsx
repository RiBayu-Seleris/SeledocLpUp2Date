import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { CONTENT, LINKS, SECTION_IDS, useContent } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolledPast } from '../../hooks/useScrolledPast'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { Icon } from '../ui/Icon'
import { SELEDOC_LOGO } from '../ui/ProductLogo'
import { SmartLink } from '../ui/SmartLink'
import { LanguageSwitch } from './LanguageSwitch'

const ease = [0.22, 1, 0.36, 1]
const NAV_IDS = CONTENT.id.nav.items.map((item) => item.href.slice(1))
const CTA_FILL = 'bg-[linear-gradient(110deg,#0a54ab,#0b84df)]'

export function Navbar() {
  const { nav, ui } = useContent()
  const scrolled = useScrolledPast(50, 24)
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const reduced = useReducedMotion()
  const { stop, start } = useSmoothScroll()
  const solid = scrolled || open
  const active = useActiveSection(NAV_IDS)

  useEffect(() => {
    if (!open) return
    stop()
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      start()
    }
  }, [open, stop, start])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 64rem)')
    const close = () => media.matches && setOpen(false)
    media.addEventListener('change', close)
    return () => media.removeEventListener('change', close)
  }, [])

  const close = () => setOpen(false)

  return (
    <header data-solid={solid ? '' : undefined} className="nav-shell pointer-events-none fixed inset-x-0 top-0 z-50">
      <AnimatePresence>
        {open && (
          <m.div
            key="backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            onClick={close}
            className="pointer-events-auto fixed inset-0 -z-10 bg-deep/25 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      <div className="nav-bar pointer-events-auto">
        <nav aria-label={ui.mainNav} className="grid min-h-11 grid-cols-[1fr_auto] items-center gap-4 lg:min-h-14 lg:grid-cols-[auto_1fr_auto] lg:gap-3 min-[75rem]:grid-cols-[1fr_auto_1fr] min-[75rem]:gap-4">
          <SmartLink href={`#${SECTION_IDS.hero}`} onNavigate={close} className="flex items-center justify-self-start rounded-md" aria-label={ui.backToTop}>
            <img
              src={SELEDOC_LOGO.src}
              alt={ui.logoAlt}
              width={SELEDOC_LOGO.width}
              height={SELEDOC_LOGO.height}
              className="h-7 w-auto max-w-none min-[360px]:h-9 min-[75rem]:h-[43px]"
            />
          </SmartLink>

          <ul className="hidden items-center gap-3 lg:flex lg:justify-self-center min-[66rem]:gap-4 min-[75rem]:gap-7 xl:gap-11">
            {nav.items.map((item) => {
              const current = item.href === `#${active}`
              return (
                <li key={item.href}>
                  <SmartLink
                    href={item.href}
                    aria-current={current ? 'location' : undefined}
                    className={`group relative block py-2 text-[14px] leading-5 font-medium whitespace-nowrap transition-colors duration-300 hover:text-ink min-[75rem]:text-[15px] ${current ? 'text-ink' : 'text-body'}`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-1 h-px origin-left bg-royal transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-x-100 ${current ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </SmartLink>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2.5 justify-self-end sm:gap-3">
            <LanguageSwitch />
            <SmartLink
              href={LINKS.app}
              className={`group relative hidden h-10 items-center gap-2 overflow-hidden rounded-[8px] ${CTA_FILL} px-3.5 text-[14px] font-medium whitespace-nowrap text-white shadow-[0_10px_22px_-14px_rgb(10_84_171/0.9)] transition-transform duration-300 active:scale-[0.97] lg:inline-flex xl:h-11 xl:px-4 xl:text-[15px]`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 opacity-0 transition-[left,opacity] duration-700 group-hover:left-[120%] group-hover:opacity-100"
              />
              <span className="relative">{nav.cta}</span>
              <span className="sr-only">{ui.opensNewTab}</span>
              <Icon
                name="arrowUpRight"
                size={14}
                strokeWidth={2}
                className="relative transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </SmartLink>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={open ? 'mobile-menu' : undefined}
              aria-label={open ? ui.closeMenu : ui.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#dedede] bg-white text-ink shadow-[0_1px_3px_rgb(12_45_70/0.08)] transition-colors hover:bg-[#edf6fd] lg:hidden"
            >
              <Icon name={open ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {open && (
            <m.div
              id="mobile-menu"
              key="menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.35, ease }}
              data-lenis-prevent
              className="mobile-menu overflow-hidden lg:hidden"
            >
              <ul className="mt-2 border-t border-line/80 pt-2">
                {nav.items.map((item, index) => {
                  const current = item.href === `#${active}`
                  return (
                    <m.li
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={reduced ? { duration: 0 } : { delay: 0.04 * index + 0.06, duration: 0.3 }}
                    >
                      <SmartLink
                        href={item.href}
                        onNavigate={close}
                        aria-current={current ? 'location' : undefined}
                        className={`flex items-center justify-between rounded-[10px] px-2 py-3 text-[16px] font-medium transition-colors hover:bg-[#eef6fc] ${current ? 'text-royal' : 'text-ink'}`}
                      >
                        {item.label}
                        <Icon name="arrowUpRight" size={14} className="text-muted" />
                      </SmartLink>
                    </m.li>
                  )
                })}
              </ul>
              <div className="mt-2 border-t border-line/80 pt-3 pb-1">
                <SmartLink
                  href={LINKS.app}
                  onNavigate={close}
                  className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] ${CTA_FILL} text-[15px] font-medium text-white`}
                >
                  {nav.cta}
                  <span className="sr-only">{ui.opensNewTab}</span>
                  <Icon name="arrowUpRight" size={14} strokeWidth={2} />
                </SmartLink>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
