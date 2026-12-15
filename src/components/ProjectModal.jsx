import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TopologyPlaceholder from './TopologyPlaceholder.jsx'
import { IconGithub, IconX } from './icons.jsx'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const lastFocused = useRef(null)

  useEffect(() => {
    if (!project) return undefined
    lastFocused.current = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lastFocused.current?.focus?.()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="modal-head">
              <div>
                <span className={`badge${project.kind === 'networking' ? '' : ' badge-muted'}`}>{project.kindLabel}</span>
                <h3 id="project-modal-title">{project.title}</h3>
              </div>
              <button type="button" ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close project details">
                <IconX width={17} height={17} />
              </button>
            </div>

            <div className="modal-body">
              <p>{project.summary}</p>

              <p className="modal-sub">Key lab activities</p>
              <ul className="modal-activities">
                {project.activities.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>

              <p className="modal-sub">Topology</p>
              <TopologyPlaceholder
                seed={project.topologySeed || project.index.charCodeAt(0) * 7}
                caption="Topology screenshot — placeholder · will be replaced with the actual GNS3 capture"
              />

              <p className="modal-sub">Technologies used</p>
              <div className="project-chips">
                {project.technologies.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>

              <div className="modal-repo">
                <IconGithub width={20} height={20} />
                <div>
                  <strong>GitHub repository</strong>
                  <span>{project.repo.note}</span>
                </div>
                <span className="pending-pill" style={{ marginLeft: 'auto' }}>
                  Pending
                </span>
              </div>

              <p className="modal-note">
                Write-ups will be expanded with real topology captures and configuration notes as the project documentation is finalised.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
