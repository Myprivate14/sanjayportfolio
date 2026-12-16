import { useEffect, useRef } from 'react'
import Sym from './Sym.jsx'
import { AnimatePresence, motion } from 'framer-motion'
import { IconArrowLeft, IconX } from './icons.jsx'
import { labStatuses } from '../data/labs.js'

/* Lab details dialog — port of the reference site's LabPreview layout:
 * header (emoji + category + title), Objective card, Tools card,
 * Key Activities checklist, Outcome card, "Back to Labs" footer.
 * Escape / × / overlay / Back all close it; body scroll locked and
 * focus saved & restored. */
export default function LabModal({ lab, onClose }) {
  const closeRef = useRef(null)
  const lastFocused = useRef(null)
  const open = Boolean(lab)

  useEffect(() => {
    if (!open) return undefined
    lastFocused.current = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      lastFocused.current?.focus?.()
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const status = lab ? labStatuses[lab.status] : null

  return (
    <AnimatePresence>
      {lab && (
        <motion.div
          className="modal-backdrop lab-modal-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="modal-panel lab-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lab-modal-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="modal-head lab-head">
              <div>
                <div className="lab-head-meta">
                  <span className="lab-emoji" aria-hidden="true">
                    <Sym value={lab.emoji} size={26} />
                  </span>
                  <span className="lab-cat-badge">{lab.category}</span>
                  {status && <span className={`status-pill ${status.className}`}>{status.label}</span>}
                </div>
                <h3 id="lab-modal-title">{lab.title}</h3>
              </div>
              <button
                type="button"
                ref={closeRef}
                className="modal-close"
                onClick={onClose}
                aria-label="Close lab details"
              >
                <IconX width={17} height={17} />
              </button>
            </div>

            <motion.div
              className="modal-body lab-body"
              key={lab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="lab-block lab-objective">
                <span className="lab-block-label">
                  <span aria-hidden="true">🔬</span> Objective
                </span>
                <p>{lab.objective}</p>
              </div>

              <div className="lab-block lab-tools-block">
                <span className="lab-block-label lab-label-muted">
                  <span aria-hidden="true">🛠️</span> Tools &amp; Technologies
                </span>
                <div className="lab-tool-chips" aria-label="Tools used">
                  {lab.tools.map((t) => (
                    <span key={t} className="btn-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lab-activities">
                <h4>Key Activities</h4>
                <ul>
                  {lab.points.map((p) => (
                    <li key={p}>
                      <span className="lab-check" aria-hidden="true">
                        ✓
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lab-block lab-outcome">
                <span className="lab-block-label lab-label-good">
                  <span aria-hidden="true">✅</span> Outcome
                </span>
                <p>{lab.outcome}</p>
              </div>
            </motion.div>

            <div className="modal-foot lab-foot">
              <button type="button" className="btn btn-primary lab-back" onClick={onClose}>
                <IconArrowLeft width={15} height={15} aria-hidden="true" /> Back to Labs
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
