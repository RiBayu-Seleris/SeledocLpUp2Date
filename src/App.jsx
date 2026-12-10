import { useEffect } from 'react'
import { useContent } from './data/content'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/navigation/Navbar'
import { Business } from './components/sections/Business'
import { Ecosystem } from './components/sections/Ecosystem'
import { FinalCta } from './components/sections/FinalCta'
import { Hero } from './components/sections/Hero'
import { Individuals } from './components/sections/Individuals'
import { Journey } from './components/sections/Journey'
import { Services } from './components/sections/Services'
import { MotionProvider } from './experience/MotionProvider'
import { useEditorialMotion, useReducedMotion, useSmoothScrolling } from './experience/motion'
import { usePagePosition } from './experience/usePagePosition'

export default function App() {
  const { ui, meta } = useContent()
  const reduced = useReducedMotion()
  useSmoothScrolling()
  useEditorialMotion(reduced)
  const journeyPosition = usePagePosition()

  useEffect(() => {
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
      link.setAttribute('href', new URL(link.getAttribute('href'), document.baseURI).href)
    })
  }, [])

  useEffect(() => {
    document.title = meta.title
    for (const [selector, value] of [
      ['meta[name="description"]', meta.description],
      ['meta[property="og:title"]', meta.title],
      ['meta[property="og:description"]', meta.description],
      ['meta[property="og:locale"]', meta.locale],
      ['meta[property="og:locale:alternate"]', meta.locale === 'id_ID' ? 'en_US' : 'id_ID'],
    ]) {
      document.querySelector(selector)?.setAttribute('content', value)
    }
  }, [meta])

  return (
    <MotionProvider reduced={reduced}>
      <a href="#main" className="skip-link">{ui.skip}</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero reduced={reduced} />
        <Ecosystem reduced={reduced} />
        <Journey reduced={reduced} restorePosition={journeyPosition} />
        <Services reduced={reduced} />
        <Individuals />
        <Business />
        <FinalCta />
      </main>
      <Footer />
    </MotionProvider>
  )
}
