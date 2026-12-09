import { useSyncExternalStore } from 'react'

export const DEFAULT_LANG = 'id'

export const LANGUAGES = [
  { code: 'id', label: 'Bahasa Indonesia', short: 'ID' },
  { code: 'en', label: 'English', short: 'EN' },
]

const STORAGE_KEY = 'seledoc_lp_language'

function readInitialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (fromUrl === 'en' || fromUrl === 'id') return fromUrl
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'en' || saved === 'id' ? saved : DEFAULT_LANG
  } catch {
    return DEFAULT_LANG
  }
}

let current = typeof window === 'undefined' ? DEFAULT_LANG : readInitialLang()
const listeners = new Set()

function applyDocumentLang(lang) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = lang
}

applyDocumentLang(current)

export function setLang(lang) {
  if (lang === current) return
  current = lang
  const url = new URL(window.location.href)
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', lang)
    window.history.replaceState(window.history.state, '', url)
  }
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // The selected language is still available for this visit.
  }
  applyDocumentLang(lang)
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useLang() {
  const read = () => current
  return useSyncExternalStore(subscribe, read, read)
}
