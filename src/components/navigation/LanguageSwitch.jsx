import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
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
  const reduced = useReducedMotion()
  const current = LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0]

  useEffect(() => {
    if (!open) return
    const onPointer = (event) => {
      if (root.current && !root.current.contains(event.target)) setOpen(false)
    }
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    const selected = LANGUAGES.findIndex((item) => item.code === lang)
    const frame = requestAnimationFrame(() => options.current[selected]?.focus())
    return () => {
      cancelAnimationFrame(frame)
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
        className="flex h-10 items-center gap-1.5 rounded-[8px] border border-[#dedede] bg-white px-2.5 shadow-[inset_0_0_17px_-3px_rgb(0_0_0/0.1)] transition-colors duration-300 hover:border-royal/60 xl:h-11 xl:px-3"
      >
        <Icon name="globe" size={18} strokeWidth={2} className="h-[18px] w-[18px] text-royal xl:h-5 xl:w-5" />
        <span className="font-poppins text-[13px] leading-none font-medium text-[#434343] sm:text-[14px]">{current.short}</span>
        <Icon
          name="chevronDown"
          size={14}
          strokeWidth={2}
          className={`h-3.5 w-3.5 text-[#878787] transition-transform duration-300 ${open ? 'rotate-180' : 'rotate-0'}`}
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
            animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.2, ease: 'easeOut' } }}
            exit={{ opacity: 0, y: -4, transition: { duration: reduced ? 0 : 0.15, ease: 'easeIn' } }}
            className="absolute top-full right-0 z-50 mt-2 w-max max-w-[calc(100vw-2rem)] min-w-[11rem] overflow-hidden rounded-[8px] border border-[#dedede] bg-white py-1.5 shadow-lg"
          >
            {LANGUAGES.map((item, index) => {
              const selected = item.code === lang
              return (
                <li key={item.code} role="none">
                  <button
                    ref={(node) => {
                      options.current[index] = node
                    }}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    lang={item.code}
                    onClick={() => choose(item.code)}
                    className={`flex min-h-11 w-full items-center justify-between gap-3 px-3 py-2 text-left font-poppins text-[13px] transition-colors duration-200 hover:bg-royal/10 focus-visible:bg-royal/10 focus-visible:outline-none sm:text-[14px] ${
                      selected ? 'font-medium text-royal' : 'text-[#434343]'
                    }`}
                  >
                    <span className="whitespace-nowrap">{item.label}</span>
                    {selected ? (
                      <Icon name="check" size={16} strokeWidth={2.5} className="h-4 w-4 shrink-0" />
                    ) : (
                      <span className="shrink-0 text-[11px] text-[#878787]">{item.short}</span>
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
