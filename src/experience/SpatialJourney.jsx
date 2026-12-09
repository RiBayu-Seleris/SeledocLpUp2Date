import { Component, Suspense, lazy, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Ecosystem } from '../components/sections/Ecosystem'
import { Hero } from '../components/sections/Hero'
import { gsap, ScrollTrigger } from './motion'
import { pinTravel } from './stageLayout'

const WorldCanvas = lazy(() => import('./WorldCanvas'))
let canRenderWebGL

function supportsWebGL() {
  if (canRenderWebGL !== undefined) return canRenderWebGL
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    canRenderWebGL = Boolean(context)
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    canRenderWebGL = false
  }
  return canRenderWebGL
}

class WorldBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFailure() }
  render() { return this.state.failed ? null : this.props.children }
}

export function SpatialJourney({ reduced, restoreAssembly }) {
  const root = useRef(null)
  const layer = useRef(null)
  const restoreFallback = useRef(false)
  const [eligible, setEligible] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const runtime = useRef({
    hero: 0, assembly: 0, intro: 0, pointerX: 0, pointerY: 0,
    active: true, selected: 0, invalidate: null, layout: null,
  }).current
  const spatial = eligible && ready && !failed && !reduced

  useEffect(() => {
    if (reduced || failed) {
      setReady(false)
      return
    }
    let live = true
    let observer
    let idle
    const begin = () => {
      idle = window.setTimeout(() => {
        if (!live || !supportsWebGL()) return
        setEligible(true)
      }, 130)
    }
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        begin()
      }, { rootMargin: '160px 0px' })
      observer.observe(root.current)
    } else begin()

    return () => {
      live = false
      observer?.disconnect()
      window.clearTimeout(idle)
    }
  }, [reduced, failed])

  useEffect(() => {
    if (!spatial) return
    const host = root.current
    const viewport = layer.current
    let visible = true
    const onVisibility = () => {
      runtime.active = visible && !document.hidden
      if (runtime.active) runtime.invalidate?.()
    }
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        onVisibility()
      })
      : null
    observer?.observe(viewport)
    document.addEventListener('visibilitychange', onVisibility)

    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return
      runtime.pointerX = (event.clientX / window.innerWidth - 0.5) * 2
      runtime.pointerY = (event.clientY / window.innerHeight - 0.5) * 2
      runtime.invalidate?.()
    }
    const onLeave = () => {
      runtime.pointerX = 0
      runtime.pointerY = 0
      runtime.invalidate?.()
    }
    const onScroll = () => { if (runtime.active) runtime.invalidate?.() }
    window.addEventListener('scroll', onScroll, { passive: true })
    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('scroll', onScroll)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      onLeave()
    }
  }, [runtime, spatial])

  useLayoutEffect(() => {
    if (!spatial) return
    const host = root.current
    const hero = host.querySelector('#top')
    const ecosystem = host.querySelector('#ecosystem')
    const pin = ecosystem.querySelector('.ecosystem-content')
    const heroSlot = hero.querySelector('[data-world-slot]')
    const ecosystemSlot = ecosystem.querySelector('[data-world-slot]')
    const light = host.querySelector('.spatial-light')
    const meter = pin.querySelector('.assembly-fill')
    let pinTrigger = null
    let measurement = 0
    const measure = () => {
      const y = window.scrollY
      const hostBounds = host.getBoundingClientRect()
      const measureSlot = (slot, correction = 0) => {
        const rect = slot.getBoundingClientRect()
        return { top: rect.top + y - correction, left: rect.left, width: rect.width, height: rect.height }
      }
      const bounds = pinTrigger ? { start: pinTrigger.start, end: pinTrigger.end } : null
      runtime.layout = {
        top: hostBounds.top + y,
        bottom: hostBounds.bottom + y,
        hero: measureSlot(heroSlot),
        ecosystem: measureSlot(ecosystemSlot, pinTravel(y, bounds)),
        pin: bounds,
      }
      runtime.invalidate?.()
    }
    const measureAfterLayout = () => {
      cancelAnimationFrame(measurement)
      measurement = requestAnimationFrame(measure)
    }
    const observer = 'ResizeObserver' in window ? new ResizeObserver(measureAfterLayout) : null
    for (const element of [host, heroSlot, ecosystemSlot]) observer?.observe(element)
    ScrollTrigger.addEventListener('refresh', measure)
    const motion = gsap.matchMedia()
    runtime.intro = window.scrollY > 20 ? 1 : 0
    runtime.active = true

    motion.add({
      full: '(min-width: 64rem) and (min-height: 700px)',
      compact: '(max-width: 63.999rem) and (min-height: 700px)',
      short: '(max-height: 699px)',
    }, ({ conditions }) => {
      const navOffset = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 88
      const shouldPin = !conditions.short && pin.offsetHeight <= window.innerHeight - navOffset() + 2
      const heroCopy = hero.querySelector('.hero-copy')
      if (runtime.intro < 1) {
        gsap.to(runtime, { intro: 1, duration: 0.86, ease: 'power2.out', onUpdate: () => runtime.invalidate?.() })
        gsap.from(hero.querySelectorAll('[data-intro-line]'), {
          yPercent: 18, duration: 0.62, stagger: 0.045, ease: 'power3.out',
          clearProps: 'transform',
        })
      }

      gsap.timeline({
        scrollTrigger: {
          trigger: hero, start: 'top top', end: 'bottom top', scrub: true,
        },
      })
        .fromTo(runtime, { hero: 0 }, { hero: 1, ease: 'none', duration: 1 }, 0)
        .fromTo(heroCopy, { y: 0 }, { y: -46, ease: 'power1.in', duration: 1 }, 0)
        .fromTo(light, { opacity: 1 }, { opacity: 0.28, duration: 1 }, 0)

      const assembly = gsap.timeline({
        scrollTrigger: {
          trigger: ecosystem,
          start: () => shouldPin ? `top ${navOffset()}px` : 'top 72%',
          end: () => shouldPin
            ? `+=${Math.round(innerHeight * (conditions.full ? 1.34 : 0.78))}`
            : 'bottom 38%',
          pin: shouldPin ? pin : false,
          scrub: true,
          invalidateOnRefresh: true,
          refreshPriority: 2,
        },
      })
      assembly.fromTo(runtime, { assembly: 0 }, { assembly: 1, ease: 'none', duration: 1 }, 0)
      assembly.fromTo(pin, { '--assembly': 0 }, { '--assembly': 1, ease: 'none', duration: 1 }, 0)
      assembly.fromTo(meter, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 }, 0)
      pinTrigger = shouldPin ? assembly.scrollTrigger : null

      ecosystem.dataset.pinned = shouldPin ? 'true' : 'false'
      host.dataset.choreographed = 'true'
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      if (restoreAssembly.current !== null && shouldPin) {
        const { start, end } = assembly.scrollTrigger
        const top = gsap.utils.interpolate(start, end, restoreAssembly.current)
        restoreAssembly.current = null
        window.scrollTo({ top, behavior: 'instant' })
        ScrollTrigger.update()
      }
      return () => {
        delete ecosystem.dataset.pinned
        delete host.dataset.choreographed
      }
    })
    return () => {
      observer?.disconnect()
      cancelAnimationFrame(measurement)
      ScrollTrigger.removeEventListener('refresh', measure)
      motion.revert()
      runtime.layout = null
      ScrollTrigger.refresh()
    }
  }, [spatial, runtime, restoreAssembly])

  const failWorld = useCallback(() => {
    const view = root.current?.querySelector('.ecosystem-content')
    const gap = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
    restoreFallback.current = Boolean(view?.closest('[data-pinned="true"]') && Math.abs(view.getBoundingClientRect().top - gap) < 3)
    setFailed(true)
    setReady(false)
  }, [])

  useLayoutEffect(() => {
    if (!failed || !restoreFallback.current) return
    root.current.querySelector('#ecosystem').scrollIntoView({ behavior: 'instant' })
    restoreFallback.current = false
  }, [failed])

  return (
    <div className="spatial-journey" ref={root} data-spatial={spatial || undefined}>
      <div className="spatial-light" aria-hidden="true" />
      {eligible && !reduced && !failed && (
        <div className="spatial-layer" aria-hidden="true">
          <div className="spatial-viewport" ref={layer}>
            <WorldBoundary onFailure={failWorld}>
              <Suspense fallback={null}>
                <WorldCanvas runtime={runtime} onReady={setReady} onFailure={failWorld} />
              </Suspense>
            </WorldBoundary>
          </div>
        </div>
      )}
      <Hero />
      <Ecosystem onNodeChange={(index) => {
        runtime.selected = index
        runtime.invalidate?.()
      }} />
    </div>
  )
}
