import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import NetworkTopology from './NetworkTopology.jsx'
import { profile } from '../data/site.js'
import { IconArrowRight, IconDownload } from './icons.jsx'
import shieldImg from '../assets/shield.webp'

const TITLES = ['Network Engineer', 'Cyber Security Analyst', 'Researcher', 'Programmer']

/* Classic typewriter loop: type forward → hold → delete backwards → next.
 * Under reduced motion it falls back to the first title, statically. */
function useTypewriter(titles, reduce) {
  const [text, setText] = useState(reduce ? titles[0] : '')

  useEffect(() => {
    if (reduce) {
      setText(titles[0])
      return undefined
    }
    let titleIndex = 0
    let charIndex = 0
    let deleting = false
    let timer

    const tick = () => {
      const full = titles[titleIndex]
      if (!deleting) {
        charIndex += 1
        setText(full.slice(0, charIndex))
        if (charIndex >= full.length) {
          deleting = true
          timer = setTimeout(tick, 1700) // hold the completed title
        } else {
          timer = setTimeout(tick, 70 + Math.random() * 50)
        }
      } else {
        charIndex -= 1
        setText(full.slice(0, charIndex))
        if (charIndex <= 0) {
          deleting = false
          titleIndex = (titleIndex + 1) % titles.length
          timer = setTimeout(tick, 350)
        } else {
          timer = setTimeout(tick, 38)
        }
      }
    }

    timer = setTimeout(tick, 600)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  return text
}

export default function Hero() {
  const reduce = useReducedMotion()
  const typed = useTypewriter(TITLES, reduce)

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.11, delayChildren: 0.18 } }
  }
  const item = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }
      }

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <NetworkTopology />
        <div className="hero-vignette" />
      </div>

      {/* Torn-paper corner at the top-left: the navy "paper" appears ripped
          away, revealing the shield picture underneath with the SK monogram. */}
      <div className="hero-tear" aria-hidden="true">
        <span className="hero-tear-edge" />
        <span className="hero-tear-photo" style={{ backgroundImage: `url(${shieldImg})` }} />
        <span className="hero-tear-sk">SK</span>
      </div>

      <div className="container hero-inner">
        <motion.div variants={container} initial="hidden" animate="show" className="hero-content">
          <motion.p variants={item} className="hero-greeting">
            Hello, this is
          </motion.p>

          <motion.h1 variants={item} className="hero-title">
            <span className="hero-name-capsule">
              {profile.name}
              <span className="title-dot">.</span>
            </span>
          </motion.h1>

          <motion.p variants={item} className="hero-role" aria-label={TITLES.join(', ')}>
            <span className="sr-only">
              Roles: {TITLES.join(', ')}
            </span>
            <span className="type-line" aria-hidden="true">
              <span className="type-text">{typed}</span>
              <span className="type-caret" />
            </span>
          </motion.p>

          <motion.div variants={item} className="hero-actions">
            <a className="btn btn-primary" href="#networking-projects">
              My Projects <IconArrowRight width={17} height={17} />
            </a>
            <button
              type="button"
              className="btn btn-outline"
              disabled
              aria-disabled="true"
              title={profile.resume.note}
            >
              <IconDownload width={17} height={17} /> Resume
              <span className="pending-pill">Pending</span>
            </button>
            <a className="btn btn-ghost" href="#contact">
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
