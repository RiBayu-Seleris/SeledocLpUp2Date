const anchors = new Map()

export function navClear() {
  if (typeof window === 'undefined') return 96
  const value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-clear'))
  return Number.isFinite(value) ? value : 96
}

export function registerAnchor(id, resolve) {
  anchors.set(id, resolve)
  return () => {
    if (anchors.get(id) === resolve) anchors.delete(id)
  }
}

export function anchorTop(id) {
  if (id === 'top') return 0
  const custom = anchors.get(id)?.()
  if (typeof custom === 'number') return custom
  const element = document.getElementById(id)
  if (!element) return null
  const offset = Number(element.dataset.anchorOffset ?? navClear() - 8)
  return Math.max(0, element.getBoundingClientRect().top + window.scrollY - offset)
}
