import { m } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { CONTENT, useContent } from '../../data/content'
import { useReducedMotion } from '../../experience/motion'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolledPast } from '../../hooks/useScrolledPast'
import { BrandMark } from '../ui/BrandMark'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'
import { LanguageSwitch } from './LanguageSwitch'

const NAV_IDS = CONTENT.id.nav.items.map(({ href }) => href.slice(1))

export function Navbar() {
  const { nav, ui } = useContent()
  const scrolled = useScrolledPast(40, 20)
  const reduced = useReducedMotion()
  const active = useActiveSection(NAV_IDS)
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const desktop = matchMedia('(min-width: 64rem)')
    const close = () => setOpen(false)
    const onOutside = (event) => {
      if (!header.current?.contains(event.target)) close()
    }
    const onEscape = (event) => {
      if (event.key !== 'Escape') return
      close()
      toggle.current?.focus()
    }
    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('focusin', onOutside)
    document.addEventListener('keydown', onEscape)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('focusin', onOutside)
      document.removeEventListener('keydown', onEscape)
    }
  }, [open])

  function renderLinks(onNavigate) {
    return nav.items.map(({ href, label }) => (
      <li key={href}>
        <SmartLink href={href} aria-current={href === '#' + active ? 'location' : undefined} onNavigate={onNavigate}>
          {label}
        </SmartLink>
      </li>
    ))
  }

  return (
    <header ref={header} className="site-header" data-compact={scrolled || undefined}>
      <m.nav
        className="site-nav"
        aria-label={ui.mainNav}
        initial={false}
        animate={{ '--nav-max': scrolled ? 1080 : 1304, '--nav-at': scrolled ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <SmartLink href="#top" className="nav-brand" aria-label={ui.backToTop} onNavigate={() => setOpen(false)}>
          <BrandMark />
        </SmartLink>
        <ul className="nav-links">{renderLinks()}</ul>
        <div className="nav-actions">
          <LanguageSwitch />
          <SmartLink className="button button-primary nav-contact" href="#partners">{nav.cta}</SmartLink>
          <button
            ref={toggle}
            type="button"
            className="nav-toggle"
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? ui.closeMenu : ui.openMenu}
            onClick={() => setOpen((visible) => !visible)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
        <m.div
          id="mobile-menu" className="mobile-menu" hidden={!open}
          initial={false} animate={{ opacity: open ? 1 : 0, y: open ? 0 : -5 }}
          transition={{ duration: reduced ? 0 : 0.21 }}
        >
          <ul>{renderLinks(() => setOpen(false))}</ul>
          <SmartLink className="button button-primary" href="#partners" onNavigate={() => setOpen(false)}>{nav.cta}</SmartLink>
        </m.div>
      </m.nav>
    </header>
  )
}
