import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { labs, labCategories, labStatuses } from '../data/labs.js'

const FILTERS = ['All', ...labCategories]

export default function Labs() {
  const [filter, setFilter] = useState('All')
  const reduce = useReducedMotion()

  const visible = useMemo(
    () => (filter === 'All' ? labs : labs.filter((l) => l.category === filter)),
    [filter]
  )

  const counts = useMemo(() => {
    const map = { All: labs.length }
    labCategories.forEach((c) => {
      map[c] = labs.filter((l) => l.category === c).length
    })
    return map
  }, [])

  return (
    <section id="labs" className="section" aria-label="Hands-on labs">
      <div className="container">
        <SectionHeader
          number="05 /"
          kicker="Practice"
          title="Hands-on labs"
          lead="A filterable log of lab practice — each entry carries an honest status of where it stands today."
        />

        <Reveal>
          <div className="labs-toolbar" role="group" aria-label="Filter labs by category">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter-chip${filter === f ? ' active' : ''}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
                <span className="count">({counts[f]})</span>
              </button>
            ))}
          </div>

          <div className="labs-legend" aria-label="Lab status legend">
            {Object.entries(labStatuses).map(([key, s]) => (
              <span key={key} className={`status-pill ${s.className}`}>
                {s.label}
              </span>
            ))}
          </div>
        </Reveal>

        <motion.ul
          className="labs-grid"
          layout={!reduce}
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035 } } }}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((lab) => {
              const status = labStatuses[lab.status]
              return (
                <motion.li
                  key={lab.id}
                  layout={!reduce}
                  variants={{
                    hidden: { opacity: 0, y: reduce ? 0 : 14 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
                  }}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                >
                  <article className="card lab-card">
                    <div className="lab-card-top">
                      <div>
                        <h3>{lab.title}</h3>
                        <p className="lab-cat">{lab.category}</p>
                      </div>
                      <span className={`status-pill ${status.className}`}>{status.label}</span>
                    </div>
                    <p className="lab-tools">{lab.tools.join(' · ')}</p>
                  </article>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </motion.ul>

        <p className="labs-count" role="status">
          Showing {visible.length} of {labs.length} labs{filter !== 'All' ? ` — filtered by “${filter}”` : ''}
        </p>
      </div>
    </section>
  )
}
