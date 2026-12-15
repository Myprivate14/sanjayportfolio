import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { navLinks, navSectionMap } from '../data/site.js'
import { IconMenu, IconX } from './icons.jsx'

/* All section ids that should drive the active indicator, including
 * sub-sections that map onto a parent nav item. */
const observedIds = [
  ...navLinks.map((l) => l.id),
  ...Object.keys(navSectionMap)
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(navSectionMap[e.target.id] || e.target.id)
          }
        })
      },
      { rootMargin: '-38% 0px -58% 0px', threshold: 0 }
    )
    observedIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className={`nav${scrolled ? ' nav-scrolled' : ''}`}>
      <div className="container nav-shell">
        <a className="brand" href="#home" aria-label="Sanjay Kumar — back to home">
          <svg className="brand-mark" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
            <path d="M4 18 10 8l6 7 6-10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
            <g fill="currentColor">
              <circle cx="4" cy="18" r="2.4" />
              <circle cx="10" cy="8" r="2.4" />
              <circle cx="16" cy="15" r="2.4" />
              <circle cx="22" cy="5" r="2.4" />
            </g>
          </svg>
          <span>
            Sanjay<span className="brand-dot">.</span>Kumar
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navLinks.map((l) => {
            const isActive = l.id === active
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`nav-link${isActive ? ' active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
              >
                {isActive && (
                  <motion.span
                    className="nav-active-pill"
                    layoutId="nav-active-pill"
                    transition={
                      reduce
                        ? { duration: 0.15 }
                        : { type: 'spring', stiffness: 420, damping: 34, mass: 0.9 }
                    }
                  />
                )}
                <span className="nav-link-label">{l.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="nav-actions">
          <a className="btn btn-primary btn-sm nav-cta" href="#contact">
            Get in touch
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <IconX /> : <IconMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduce ? 0.1 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="container mobile-nav" aria-label="Mobile navigation">
              {navLinks.map((l) => {
                const isActive = l.id === active
                return (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    className={`mobile-link${isActive ? ' active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{l.label}</span>
                    <span className="mono-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                )
              })}
              <a className="btn btn-primary mobile-cta" href="#contact" onClick={() => setMobileOpen(false)}>
                Get in touch
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
