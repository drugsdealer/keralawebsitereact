import { useState, useEffect, useCallback } from 'react'
import './index.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Kerala from './components/Kerala'
import Program from './components/Program'
import ParallaxQuote from './components/ParallaxQuote'
import Goals from './components/Reviews'
import Gallery from './components/Gallery'
import ForumGallery from './components/ForumGallery'
import Audience from './components/Audience'
import Organizers from './components/Organizers'
import Partners from './components/Partners'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [progress, setProgress] = useState(0)

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY
      const max = document.body.scrollHeight - window.innerHeight
      setScrolled(sy > 60)
      setShowTop(sy > 400)
      setProgress(max > 0 ? (sy / max) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal, .reveal-left').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  })

  return (
    <>
      <div id="readProgress" style={{ width: `${progress}%` }} />

      <Navbar scrolled={scrolled} />

      <main>
        <Hero scrollTo={scrollTo} />
        <About />
        <Kerala />
        <Program />
        <ParallaxQuote />
        <Goals />
        <Gallery />
        <ForumGallery />
        <Audience />
        <Organizers />
        <Partners />
        <ContactForm />
      </main>

      <Footer scrollTo={scrollTo} />

      <button
        id="scrollTop"
        className={showTop ? 'visible' : ''}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Наверх"
      >
        <i className="fas fa-arrow-up" style={{ fontSize: '.85rem' }} />
      </button>
    </>
  )
}
