import { useState } from 'react'

const NAV_LINKS = [
  { id: 'about', label: 'О конференции' },
  { id: 'program', label: 'Программа' },
  { id: 'reviews', label: 'Цели' },
  { id: 'audience', label: 'Участники' },
  { id: 'organizers', label: 'Организаторы' },
]

export default function Navbar({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        {/* Логотип: эмблема + текст */}
        <a
          href="#"
          className="nav-logo"
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          style={{ display: 'flex', alignItems: 'center', gap: '.7rem' }}
        >
          {/* Эмблема */}
          <span className="nav-emblem">
            <i className="fas fa-leaf" />
          </span>
          {/* Полный текст — только десктоп */}
          <span className="nav-logo-full">Preventive Medicine Forum</span>
          {/* Короткий текст — только мобайл */}
          <span className="nav-logo-short">PMF&nbsp;2026</span>
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id) }}>{label}</a>
            </li>
          ))}
        </ul>

        <button className="nav-cta" onClick={() => scrollTo('contact')}>
          <span>Принять участие</span>
        </button>

        <button className="nav-hamburger" onClick={() => setMenuOpen(true)} aria-label="Меню">
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)}>✕</button>
        {NAV_LINKS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id) }}>{label}</a>
        ))}
        <button className="btn-primary" onClick={() => scrollTo('contact')}>Принять участие</button>
      </div>
    </>
  )
}
