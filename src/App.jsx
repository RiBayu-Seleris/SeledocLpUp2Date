import { LazyMotion, MotionConfig } from 'framer-motion'
import { useEffect, useLayoutEffect } from 'react'
import { Footer } from './components/layout/Footer'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { Navbar } from './components/navigation/Navbar'
import { Business } from './components/sections/Business'
import { Connect } from './components/sections/Connect'
import { Experience } from './components/sections/Experience'
import { Faq } from './components/sections/Faq'
import { FinalCta } from './components/sections/FinalCta'
import { Glance } from './components/sections/Glance'
import { Hero } from './components/sections/Hero'
import { Individuals } from './components/sections/Individuals'
import { Showcase } from './components/sections/Showcase'
import { Statement } from './components/sections/Statement'
import { Umbrella } from './components/sections/Umbrella'
import { useContent } from './data/content'
import { ScrollTrigger } from './utils/gsap'

const loadFeatures = () => import('./utils/motionFeatures').then((module) => module.default)

export default function App() {
  const { ui, meta } = useContent()

  useLayoutEffect(() => {
    document.title = meta.title
    for (const [selector, value] of [
      ['meta[name="description"]', meta.description],
      ['meta[property="og:title"]', meta.title],
      ['meta[property="og:description"]', meta.description],
      ['meta[property="og:locale"]', meta.locale],
    ]) {
      document.querySelector(selector)?.setAttribute('content', value)
    }
  }, [meta])

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [meta])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.toggleAttribute('data-live', entry.isIntersecting)),
      { rootMargin: '12% 0px' },
    )
    document.querySelectorAll('[data-ambient]').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          <a href="#main" className="skip-link">
            {ui.skip}
          </a>
          <Navbar />
          <main id="main" tabIndex={-1}>
            <Hero />
            <Statement />
            <Umbrella />
            <Showcase />
            <Experience />
            <Individuals />
            <Connect />
            <Business />
            <Glance />
            <Faq />
            <FinalCta />
          </main>
          <Footer />
        </SmoothScroll>
      </MotionConfig>
    </LazyMotion>
  )
}
