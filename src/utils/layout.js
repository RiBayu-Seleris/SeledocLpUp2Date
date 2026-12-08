export function navClear() {
  if (typeof window === 'undefined') return 96
  const value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-clear'))
  return Number.isFinite(value) ? value : 96
}
