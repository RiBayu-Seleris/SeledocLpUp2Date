import { useEffect } from 'react'
import { useContent } from './data/content'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/navigation/Navbar'
import { Business } from './components/sections/Business'
import { Experience } from './components/sections/Experience'
import { FinalCta } from './components/sections/FinalCta'
import { Individuals } from './components/sections/Individuals'
import { Intelligence } from './components/sections/Intelligence'
import { MotionProvider } from './experience/MotionProvider'
import { SpatialJourney } from './experience/SpatialJourney'
import { useReducedMotion, useSmoothScrolling, useSupportingMotion } from './experience/motion'
import { usePagePosition } from './experience/usePagePosition'

export default function App() {
  const { ui, meta } = useContent()
  const reduced = useReducedMotion()
  useSmoothScrolling(reduced)
  useSupportingMotion(reduced)
  const restoreAssembly = usePagePosition()

  useEffect(() => {
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [meta])

  return (
    <MotionProvider reduced={reduced}>
      <a href="#main" className="skip-link">{ui.skip}</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <SpatialJourney reduced={reduced} restoreAssembly={restoreAssembly} />
        <Intelligence reduced={reduced} />
        <Experience />
        <Individuals />
        <Business />
        <FinalCta />
      </main>
      <Footer />
    </MotionProvider>
  )
}
