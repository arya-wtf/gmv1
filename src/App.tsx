import { useEffect } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import { useScrollReveal } from './hooks/useScrollReveal'
import { Nav } from './components/layout/Nav'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Vision } from './sections/Vision'
import { Market } from './sections/Market'
import { Sederhana } from './sections/Sederhana'
import { Expansion } from './sections/Expansion'
import { WhyGmv } from './sections/WhyGmv'
import { Footprint } from './sections/Footprint'
import { Team } from './sections/Team'
import { Press } from './sections/Press'
import { Contact } from './sections/Contact'

function PageContent() {
  useScrollReveal()

  // Re-run scroll reveal on language change (new DOM elements appear)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed')
        })
      },
      { threshold: 0.12 }
    )
    const els = document.querySelectorAll('.reveal:not(.revealed)')
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  })

  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <About />
        <Vision />
        <Market />
        <Sederhana />
        <Expansion />
        <WhyGmv />
        <Footprint />
        <Team />
        <Press />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <PageContent />
    </LanguageProvider>
  )
}
