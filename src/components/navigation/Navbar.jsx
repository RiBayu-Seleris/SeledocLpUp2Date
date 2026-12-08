import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { CONTENT, SECTION_IDS, useContent } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolledPast } from '../../hooks/useScrolledPast'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { Icon } from '../ui/Icon'
import { SELEDOC_LOGO } from '../ui/ProductLogo'
import { SmartLink } from '../ui/SmartLink'
import { LanguageSwitch } from './LanguageSwitch'

const ease = [0.22, 1, 0.36, 1]
const NAV_IDS = CONTENT.id.nav.items.map((item) => item.href.slice(1))

export function Navbar() {
  const scrolled = useScrolledPast(50, 24)
  const { nav, ui } = useContent()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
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
          <motion.div
            key="backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="pointer-events-auto fixed inset-0 -z-10 bg-deep/25 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.15 }}
        className="nav-bar pointer-events-auto"
      >
        <nav
          aria-label={ui.mainNav}
          className="grid min-h-11 grid-cols-[1fr_auto] items-center gap-4 lg:min-h-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-7"
        >
          <SmartLink
            href={`#${SECTION_IDS.hero}`}
            onNavigate={close}
            className="flex min-h-11 items-center justify-self-start rounded-md"
            aria-label={ui.backToTop}
          >
            <img
              src={SELEDOC_LOGO.src}
              alt={ui.logoAlt}
              width={SELEDOC_LOGO.width}
              height={SELEDOC_LOGO.height}
              className="h-7 w-auto max-w-none min-[360px]:h-8 sm:h-9 lg:h-10"
            />
          </SmartLink>

          <ul className="hidden items-center gap-6 lg:flex xl:gap-9">
            {nav.items.map((item) => {
              const current = item.href === `#${active}`
              return (
                <li key={item.href}>
                  <SmartLink
                    href={item.href}
                    aria-current={current ? 'location' : undefined}
                    className={`group relative block py-2 text-[14px] leading-5 whitespace-nowrap transition-colors duration-300 xl:text-[15px] ${
                      current ? 'font-semibold text-royal' : 'font-medium text-[#434a5e] hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-[linear-gradient(90deg,#16b9e2,#0a54ab)] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-x-100 ${
                        current ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </SmartLink>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2.5 justify-self-end">
            <LanguageSwitch />
            <SmartLink
              href={`#${SECTION_IDS.partners}`}
              className="btn btn-primary hidden !min-h-10 !px-5 !text-[14px] lg:inline-flex"
            >
              {nav.cta}
            </SmartLink>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? ui.closeMenu : ui.openMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#dedede] bg-white text-ink shadow-sm transition-colors hover:bg-frost lg:hidden"
            >
              <Icon name={open ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-menu"
              key="menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              className="overflow-hidden lg:hidden"
            >
              <ul className="mt-2 border-t border-line/80 pt-2">
                {nav.items.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index + 0.06, duration: 0.3 }}
                  >
                    <SmartLink
                      href={item.href}
                      onNavigate={close}
                      aria-current={item.href === `#${active}` ? 'location' : undefined}
                      className={`flex min-h-12 items-center rounded-[10px] px-2 text-[16px] font-medium transition-colors hover:bg-frost ${
                        item.href === `#${active}` ? 'text-royal' : 'text-ink'
                      }`}
                    >
                      {item.label}
                    </SmartLink>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-2 border-t border-line/80 pt-3 pb-2">
                <SmartLink href={`#${SECTION_IDS.partners}`} onNavigate={close} className="btn btn-primary w-full">
                  {nav.cta}
                </SmartLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  )
}
