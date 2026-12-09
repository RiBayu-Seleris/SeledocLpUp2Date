import { useLayoutEffect, useRef } from 'react'

const positionKey = 'seledoc.scrollPosition'

function readSavedPosition() {
  const navigation = performance.getEntriesByType('navigation')[0]
  if (navigation?.type !== 'reload') return null
  try {
    const position = JSON.parse(sessionStorage.getItem(positionKey))
    return position?.url === window.location.href ? position : null
  } catch {
    return null
  }
}

export function usePagePosition() {
  const saved = useRef(readSavedPosition())
  const assembly = useRef(saved.current?.assembly ?? null)
  const applied = useRef(false)

  useLayoutEffect(() => {
    const clearance = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 88
    let storageTimer = 0
    let restoreFrame = 0

    if (!applied.current) {
      applied.current = true
      const previous = saved.current
      const section = previous && document.getElementById(previous.anchor)
      if (section && assembly.current === null) {
        const top = section.getBoundingClientRect().top + window.scrollY + previous.offset
        window.scrollTo({ top, behavior: 'instant' })
      } else {
        const anchor = section ?? document.getElementById(window.location.hash.slice(1))
        anchor?.scrollIntoView({ behavior: 'instant' })
      }
    }

    function snapshot() {
      const sections = Array.from(document.querySelectorAll('main section[id]'))
      const anchor = sections.reverse().find((section) => section.getBoundingClientRect().top <= clearance + 2)
      if (!anchor) return null
      const frame = anchor.id === 'ecosystem' ? anchor.querySelector('.ecosystem-content') : null
      const progress = frame && anchor.dataset.pinned === 'true'
        ? Number(frame.style.getPropertyValue('--assembly'))
        : null
      return {
        url: window.location.href,
        anchor: anchor.id,
        offset: -anchor.getBoundingClientRect().top,
        assembly: progress,
      }
    }

    function store() {
      const position = snapshot()
      if (!position) return
      try {
        sessionStorage.setItem(positionKey, JSON.stringify(position))
      } catch {
        // Native fragment navigation still works when storage is unavailable.
      }
    }

    function onAnchor(event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!(event.target instanceof Element) || !event.target.closest('a[href^="#"]')) return
      history.replaceState({ ...history.state, seledocBackPosition: window.scrollY }, '')
    }

    function onBack(event) {
      const top = event.state?.seledocBackPosition
      if (!Number.isFinite(top)) return
      cancelAnimationFrame(restoreFrame)
      restoreFrame = requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }))
    }

    const queueStore = () => {
      window.clearTimeout(storageTimer)
      storageTimer = window.setTimeout(store, 150)
    }
    const onHidden = () => { if (document.hidden) store() }
    const cancelPending = () => { assembly.current = null }

    window.addEventListener('click', onAnchor, true)
    window.addEventListener('popstate', onBack)
    window.addEventListener('scroll', queueStore, { passive: true })
    window.addEventListener('pagehide', store)
    document.addEventListener('visibilitychange', onHidden)
    window.addEventListener('wheel', cancelPending, { passive: true })
    window.addEventListener('pointerdown', cancelPending, { passive: true })
    window.addEventListener('keydown', cancelPending)
    return () => {
      window.clearTimeout(storageTimer)
      cancelAnimationFrame(restoreFrame)
      window.removeEventListener('click', onAnchor, true)
      window.removeEventListener('popstate', onBack)
      window.removeEventListener('scroll', queueStore)
      window.removeEventListener('pagehide', store)
      document.removeEventListener('visibilitychange', onHidden)
      window.removeEventListener('wheel', cancelPending)
      window.removeEventListener('pointerdown', cancelPending)
      window.removeEventListener('keydown', cancelPending)
    }
  }, [])

  return assembly
}
