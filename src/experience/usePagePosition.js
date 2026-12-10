import { useLayoutEffect, useRef } from 'react'
import { journeyMotion } from './motion'

const positionKey = 'seledoc.scrollPosition'
const anchors = 'main section[id], #contact'

export function usePagePosition() {
  const applied = useRef(false)
  const journeyPosition = useRef(null)

  useLayoutEffect(() => {
    let restoreFrame = 0
    if (!applied.current) {
      applied.current = true
      let previous
      try {
        const navigation = performance.getEntriesByType('navigation')[0]
        if (navigation?.type === 'reload') previous = JSON.parse(sessionStorage.getItem(positionKey))
      } catch {
        // Storage can be unavailable in private or restricted environments.
      }
      const section = previous?.url === location.href && document.getElementById(previous.anchor)
      if (section && Number.isFinite(previous.offset)) {
        if (section.id === 'how-it-works' && matchMedia(journeyMotion).matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          journeyPosition.current = previous.offset
          section.scrollIntoView({ behavior: 'instant' })
        } else {
          const top = section.getBoundingClientRect().top + window.scrollY + previous.offset
          window.scrollTo({ top, behavior: 'instant' })
        }
      } else {
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
      }
    }

    function store() {
      const clearance = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 88
      const anchor = Array.from(document.querySelectorAll(anchors)).reverse().find((section) => section.getBoundingClientRect().top <= clearance + 2)
      if (!anchor) return
      try {
        sessionStorage.setItem(positionKey, JSON.stringify({
          url: location.href, anchor: anchor.id, offset: -anchor.getBoundingClientRect().top,
        }))
      } catch {
        // Native fragment navigation still works when storage is unavailable.
      }
    }

    function onAnchor(event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!(event.target instanceof Element) || !event.target.closest('a[href^="#"]')) return
      history.replaceState({ ...history.state, seledocBackPosition: window.scrollY }, '')
    }

    function onBack(event) {
      const top = event.state?.seledocBackPosition
      if (!Number.isFinite(top)) return
      cancelAnimationFrame(restoreFrame)
      restoreFrame = requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }))
    }

    window.addEventListener('click', onAnchor, true)
    window.addEventListener('popstate', onBack)
    window.addEventListener('pagehide', store)
    const onHidden = () => { if (document.hidden) store() }
    document.addEventListener('visibilitychange', onHidden)
    return () => {
      cancelAnimationFrame(restoreFrame)
      window.removeEventListener('click', onAnchor, true)
      window.removeEventListener('popstate', onBack)
      window.removeEventListener('pagehide', store)
      document.removeEventListener('visibilitychange', onHidden)
    }
  }, [])

  return journeyPosition
}
