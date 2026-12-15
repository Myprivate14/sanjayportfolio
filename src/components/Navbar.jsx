import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { navLinks, navSectionMap } from '../data/site.js'
import { IconMenu, IconX, IconSun, IconMoon } from './icons.jsx'

/* All section ids that should drive the active indicator, including
 * sub-sections that map onto a parent nav item. */
const observedIds = [
  ...navLinks.map((l) => l.id),
  ...Object.keys(navSectionMap)
]

function readTheme() {
  try {
    return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, setTheme] = useState(readTheme)
  const reduce = useReducedMotion()

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage unavailable — theme still applies for this session */
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', next === 'light' ? '#eef3f9' : '#050a14')
  }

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
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <IconSun /> : <IconMoon />}
          </button>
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
