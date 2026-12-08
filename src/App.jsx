import { useEffect } from 'react'
import { useContent } from './data/content'
import { Footer } from './components/layout/Footer'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { Navbar } from './components/navigation/Navbar'
import { Business } from './components/sections/Business'
import { Connect } from './components/sections/Connect'
import { Ecosystem } from './components/sections/Ecosystem'
import { Experience } from './components/sections/Experience'
import { FinalCta } from './components/sections/FinalCta'
import { Hero } from './components/sections/Hero'
import { Individuals } from './components/sections/Individuals'
import { Intelligence } from './components/sections/Intelligence'

export default function App() {
  const { ui, meta } = useContent()

  useEffect(() => {
    document.title = meta.title
  }, [meta.title])

  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-ink shadow-sm focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {ui.skip}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ecosystem />
        <Intelligence />
        <Connect />
        <Experience />
        <Individuals />
        <Business />
        <FinalCta />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
