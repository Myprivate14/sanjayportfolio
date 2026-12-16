import { useEffect, useRef, useState } from 'react'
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

/* Particle-network canvas background — drifting dots joined by thin links
 * when they get close (ported from the reference Networking-Website hero).
 * Reduced motion renders a single static frame; the loop also pauses while
 * the tab is hidden. Particle count is capped to keep the O(n²) link pass
 * cheap on large screens. */
function useParticleNetwork(canvasRef, reduce) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let raf = 0
    let w = 0
    let h = 0
    let particles = []

    const COLOR = '56, 225, 255'
    const LINK_DIST = 120

    const init = () => {
      const parent = canvas.parentElement
      const rect = parent ? parent.getBoundingClientRect() : canvas.getBoundingClientRect()
      w = canvas.width = Math.max(1, Math.floor(rect.width))
      h = canvas.height = Math.max(1, Math.floor(rect.height))
      const count = Math.min(Math.floor((w * h) / 16000), 70)
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 1.6 + 0.7,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        a: Math.random() * 0.4 + 0.18
      }))
    }

    const draw = (advance) => {
      ctx.clearRect(0, 0, w, h)
      if (advance) {
        for (const p of particles) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
        }
      }
      ctx.lineWidth = 0.6
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < LINK_DIST) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(${COLOR}, ${0.13 * (1 - dist / LINK_DIST)})`
            ctx.stroke()
          }
        }
      }
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${COLOR}, ${p.a})`
        ctx.fill()
      }
    }

    const loop = () => {
      draw(true)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (!reduce && !raf) raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    init()
    if (reduce) {
      draw(false) // static frame, no animation
    } else {
      start()
    }

    const onResize = () => {
      init()
      if (reduce) draw(false)
    }
    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stop()
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [canvasRef, reduce])
}

export default function Hero() {
  const reduce = useReducedMotion()
  const canvasRef = useRef(null)
  useParticleNetwork(canvasRef, reduce)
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
        <canvas ref={canvasRef} className="hero-particles" />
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
            {profile.resume.available ? (
              <a
                className="btn btn-outline"
                href={`${import.meta.env.BASE_URL}${profile.resume.page || profile.resume.file}`}
                target="_blank"
                rel="noopener noreferrer"
                title={profile.resume.note}
                aria-label="Open resume in a new tab"
              >
                <IconDownload width={17} height={17} /> Resume
              </a>
            ) : (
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
            )}
            <a className="btn btn-ghost" href="#contact">
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
