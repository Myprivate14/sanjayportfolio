import { motion, useReducedMotion } from 'framer-motion'
import NetworkTopology from './NetworkTopology.jsx'
import { profile } from '../data/site.js'
import { IconArrowRight, IconDownload } from './icons.jsx'

/* Minimal cinematic hero: name in a cylindrical capsule, designation,
 * and three actions — nothing else. */
export default function Hero() {
  const reduce = useReducedMotion()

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

      <div className="container hero-inner">
        <motion.div variants={container} initial="hidden" animate="show" className="hero-content">
          <motion.h1 variants={item} className="hero-title">
            <span className="hero-name-capsule">
              {profile.name}
              <span className="title-dot">.</span>
            </span>
          </motion.h1>

          <motion.p variants={item} className="hero-role">
            {profile.role}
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
