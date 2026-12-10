import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useId, useRef, useState } from 'react'
import { useContent } from '../../data/content'
import { LANGUAGES, setLang, useLang } from '../../i18n/lang'
import { Icon } from '../ui/Icon'

export function LanguageSwitch() {
  const lang = useLang()
  const { ui } = useContent()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const button = useRef(null)
  const options = useRef([])
  const listId = useId()
  const current = LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0]

  useEffect(() => {
    if (!open) return
    const onPointer = (event) => {
      if (root.current && !root.current.contains(event.target)) setOpen(false)
    }
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    const selected = LANGUAGES.findIndex((item) => item.code === lang)
    requestAnimationFrame(() => options.current[selected]?.focus())
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, lang])

  const choose = (code) => {
    setOpen(false)
    button.current?.focus()
    requestAnimationFrame(() => setTimeout(() => setLang(code)))
  }

  const onListKey = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const index = options.current.findIndex((option) => option === document.activeElement)
    const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + LANGUAGES.length) % LANGUAGES.length
    options.current[next]?.focus()
  }

  return (
    <div ref={root} className="relative shrink-0">
      <button
        ref={button}
        type="button"
        aria-label={`${current.short}, ${ui.changeLanguage}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen((value) => !value)}
        className="flex h-11 items-center gap-1.5 rounded-[10px] border border-[#dedede] bg-white px-2.5 text-ink shadow-sm transition-colors duration-300 hover:bg-frost lg:h-10 lg:rounded-full lg:px-3"
      >
        <Icon name="globe" size={18} strokeWidth={1.9} className="text-royal" />
        <span className="text-[13px] leading-none font-semibold sm:text-[14px]">{current.short}</span>
        <Icon
          name="chevronDown"
          size={14}
          strokeWidth={2}
          className={`text-[#878787] transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.ul
            id={listId}
            role="listbox"
            aria-label={ui.changeLanguage}
            onKeyDown={onListKey}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.15, ease: 'easeIn' } }}
            className="absolute top-full right-0 z-50 mt-2 w-max min-w-[12rem] overflow-hidden rounded-[12px] border border-[#dedede] bg-white py-1.5 shadow-sm"
          >
            {LANGUAGES.map((item, index) => {
              const selected = item.code === lang
              return (
                <li key={item.code}>
                  <button
                    ref={(node) => {
                      options.current[index] = node
                    }}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    lang={item.code}
                    onClick={() => choose(item.code)}
                    className={`flex min-h-11 w-full items-center justify-between gap-3 px-3.5 py-2 text-left text-[14px] transition-colors duration-200 hover:bg-frost focus-visible:bg-frost focus-visible:outline-none ${
                      selected ? 'font-semibold text-royal' : 'font-medium text-ink'
                    }`}
                  >
                    <span className="whitespace-nowrap">{item.label}</span>
                    {selected ? (
                      <Icon name="check" size={16} strokeWidth={2.5} />
                    ) : (
                      <span className="text-[11px] text-[#878787]">{item.short}</span>
                    )}
                  </button>
                </li>
              )
            })}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
