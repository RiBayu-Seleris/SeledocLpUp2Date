let cached = null

export function hasWebGL() {
  if (cached !== null) return cached
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
    cached = Boolean(context)
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    cached = false
  }
  return cached
}

export function renderBudget() {
  if (typeof window === 'undefined') return { dpr: [1, 1.5], tier: 'high' }
  const narrow = window.matchMedia('(max-width: 767px)').matches
  const memory = navigator.deviceMemory ?? 8
  const cores = navigator.hardwareConcurrency ?? 8
  const low = narrow || memory <= 4 || cores <= 4
  return { dpr: low ? [1, 1.25] : [1, 1.5], tier: low ? 'low' : 'high' }
}
