import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import Sym from './Sym.jsx'
import SectionHeader from './SectionHeader.jsx'
import { labs, labCategories, labStatuses } from '../data/labs.js'
import LabModal from './LabModal.jsx'
import { IconArrowUpRight } from './icons.jsx'

const FILTERS = ['All', ...labCategories]

export default function Labs() {
  const [filter, setFilter] = useState('All')
  const [activeLab, setActiveLab] = useState(null)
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
          number="06 /"
          kicker="Practice"
          title="Hands-on labs"
          lead="A filterable log of lab practice — each entry carries an honest status of where it stands today."
          center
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
                      <span className="lab-emoji" aria-hidden="true">
                        <Sym value={lab.emoji} size={22} />
                      </span>
                      <span className="lab-cat-badge">{lab.category}</span>
                    </div>
                    <h3>{lab.title}</h3>
                    <div className="lab-tool-chips" aria-label="Tools used">
                      {lab.tools.map((t) => (
                        <span key={t} className="btn-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="lab-meta">
                      <span className="lab-acts">
                        <span aria-hidden="true">🧪</span> {lab.points.length} key activities
                      </span>
                      <span className={`status-pill ${status.className}`}>{status.label}</span>
                    </div>
                    <button
                      type="button"
                      className="lab-open"
                      onClick={() => setActiveLab(lab)}
                      aria-haspopup="dialog"
                      aria-label={`View details of ${lab.title}`}
                    >
                      View Lab Details <IconArrowUpRight width={14} height={14} aria-hidden="true" />
                    </button>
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

      <LabModal lab={activeLab} onClose={() => setActiveLab(null)} />
    </section>
  )
}
