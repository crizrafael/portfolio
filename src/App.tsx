import { useEffect, useRef } from 'react'
import About from './components/About'
import { Contact, Footer } from './components/Contact'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Starfield from './components/Starfield'
import Work from './components/Work'
import { setupReveals, startSmoothScroll } from './lib/motion'

export default function App() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stopScroll = startSmoothScroll()
    const stopReveals = root.current ? setupReveals(root.current) : () => {}
    return () => {
      stopReveals()
      stopScroll()
    }
  }, [])

  return (
    <div ref={root} className="relative isolate">
      <Starfield />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Work />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
