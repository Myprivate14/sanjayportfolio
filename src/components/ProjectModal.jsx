import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TopologyPlaceholder from './TopologyPlaceholder.jsx'
import { IconArrowLeft, IconChevronLeft, IconChevronRight, IconGithub, IconX } from './icons.jsx'
import { projectDetails, toolInfo } from '../data/projectDetails.js'
import { academicDetails } from '../data/academicDetails.js'
import { securityGalleries } from '../data/securityVisuals.js'
import WorkflowDiagram from './WorkflowDiagram.jsx'
import TechSymbol from './TechSymbol.jsx'
import { networkingLevels } from '../data/projects.js'

const levelNameOf = (n) => networkingLevels.find((l) => l.level === n)?.name || ''

/* Honest fallback sections for projects without ported detail pages —
 * built only from what projects.js actually states. Nothing invented. */
function fallbackSections(project) {
  return [
    { type: 'prose', title: 'Project Overview', paras: [project.summary] },
    { type: 'checks', title: 'Project Objectives', items: project.points },
    {
      type: 'tools',
      title: 'Tools & Technologies',
      items: project.technologies.map((t) => {
        const info = toolInfo[t]
        return { icon: info ? info[0] : '🔧', title: t, text: info ? info[1] : '' }
      })
    },
    ...(project.activities && project.activities.length
      ? [
          {
            type: 'steps',
            title: 'What I Did',
            items: project.activities.map((a, i) => ({ n: String(i + 1), title: '', text: a }))
          }
        ]
      : []),
    { type: 'topology', title: 'Project Screenshots' }
  ]
}

function SectionTitle({ children }) {
  return <h3 className="rp-section-title">{children}</h3>
}

/* Renders one rich section by type. */
function RichSection({ section, project, onGallery }) {
  switch (section.type) {
    case 'gallery':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="rp-gallery">
            {section.items.map((it, i) => (
              <button
                type="button"
                key={it.src}
                className="rp-gallery-item"
                onClick={() => onGallery(i)}
                aria-label={`Open larger preview: ${it.caption}`}
              >
                <img src={it.src} alt={it.caption} loading="eager" decoding="async" />
                <span className="rp-gallery-caption">{it.caption}</span>
              </button>
            ))}
          </div>
          <p className="rp-gallery-note">
            Every visual is marked SIMULATED LAB VISUAL / ILLUSTRATIVE inside the artwork —
            sample material for presentation, not genuine captured lab evidence.
          </p>
        </section>
      )

    case 'prose':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="rp-card">
            {section.paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )

    case 'problem':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="rp-problem-grid">
            <div className="rp-ps-card rp-ps-bad">
              <span className="rp-ps-icon" aria-hidden="true">{section.problem.icon || '⚠️'}</span>
              <h4>{section.problem.title}</h4>
              <p>{section.problem.text}</p>
            </div>
            <span className="rp-arrow" aria-hidden="true">→</span>
            <div className="rp-ps-card rp-ps-good">
              <span className="rp-ps-icon" aria-hidden="true">{section.solution.icon || '✓'}</span>
              <h4>{section.solution.title}</h4>
              <p>{section.solution.text}</p>
            </div>
          </div>
        </section>
      )

    case 'dora':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="rp-card">
            <p>{section.intro}</p>
            <div className="rp-dora-grid">
              {section.items.map((d) => (
                <div key={d.letter} className="rp-dora-step">
                  <span className="rp-dora-letter">{d.letter}</span>
                  <h4>{d.title}</h4>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )

    case 'checks':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="rp-card">
            <ul className="rp-checks">
              {section.items.map((it) => (
                <li key={it}>
                  <span aria-hidden="true">✓</span> {it}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )

    case 'diagram':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <WorkflowDiagram kind={section.diagram} />
        </section>
      )

    case 'chips':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="project-chips" aria-label="Technologies and protocols">
            {section.items.map((t) => (
              <span key={t} className="chip">
                <TechSymbol tech={t} noLucide={project.kind === 'academic'} />
                {t}
              </span>
            ))}
          </div>
        </section>
      )

    case 'tools':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="rp-tools-grid">
            {section.items.map((t) => (
              <div key={t.title} className="rp-tool">
                <span className="rp-tool-icon" aria-hidden="true">{t.icon}</span>
                <h4>{t.title}</h4>
                {t.text && <p>{t.text}</p>}
              </div>
            ))}
          </div>
        </section>
      )

    case 'steps':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="rp-steps-grid">
            {section.items.map((s) => (
              <div key={s.n + s.title} className="rp-step">
                <span className="rp-step-number">{s.n}</span>
                <div>
                  {s.title && <h4>{s.title}</h4>}
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )

    case 'commands':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="rp-code-grid">
            {section.items.map((c) => (
              <div key={c.header} className="rp-code">
                <div className="rp-code-header">{c.header}</div>
                <pre>{c.code}</pre>
              </div>
            ))}
          </div>
        </section>
      )

    case 'screenshots':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="rp-shots-grid">
            {section.items.map((s) => (
              <div key={s.filename} className="rp-shot">
                <span className="rp-shot-icon" aria-hidden="true">{s.icon}</span>
                <p>{s.caption}</p>
                <span className="rp-shot-file">{s.filename}</span>
              </div>
            ))}
          </div>
        </section>
      )

    case 'learnings':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <div className="rp-learn-grid">
            {section.items.map((l) => (
              <div key={l.title} className="rp-learn">
                <span className="rp-learn-icon" aria-hidden="true">{l.icon}</span>
                <h4>{l.title}</h4>
                <p>{l.text}</p>
              </div>
            ))}
          </div>
        </section>
      )

    case 'ascii':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <pre className="rp-ascii">{section.text}</pre>
        </section>
      )

    case 'topology':
      return (
        <section className="rp-section">
          <SectionTitle>{section.title}</SectionTitle>
          <TopologyPlaceholder
            seed={project.topologySeed || (project.index && project.index.charCodeAt(0) * 7) || 7}
            caption="Illustrative topology diagram — placeholder"
          />
        </section>
      )

    default:
      return null
  }
}

/* Full-screen project details dialog.
 * - Sticky head (title + ×) and toolbar (← Back + project counter)
 * - Rich sections: overview, problem/solved, objectives, tools, steps,
 *   commands, screenshots, learnings, results — ported from the author's
 *   own reference project pages where available
 * - Footer: Back to Projects + Prev / Next project switching (buttons and
 *   ArrowLeft / ArrowRight keys), Escape closes
 * - Body scroll locked, focus saved and restored */
export default function ProjectModal({ project, items, onSelect, onClose }) {
  const closeRef = useRef(null)
  const lastFocused = useRef(null)
  const [dir, setDir] = useState(0)
  const [lightbox, setLightbox] = useState(null)

  const open = Boolean(project)
  const galleryItems = project ? securityGalleries[project.id] || null : null
  const list = Array.isArray(items) && items.length > 1 ? items : null
  const index = list && project ? list.findIndex((p) => p.id === project.id) : -1
  const hasPrev = index > 0
  const hasNext = index >= 0 && index < list.length - 1
  const nextProject = hasNext ? list[index + 1] : null
  const prevProject = hasPrev ? list[index - 1] : null

  const go = (delta) => {
    if (!list || index < 0) return
    const next = index + delta
    if (next < 0 || next >= list.length) return
    setDir(delta)
    onSelect?.(list[next])
  }

  /* Open/close lifecycle only — switching projects must not steal focus
   * or toggle the body lock. */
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

  /* Close the lightbox when switching projects. */
  useEffect(() => {
    setLightbox(null)
  }, [project?.id])

  /* Key handler re-registered each render so it always sees fresh state.
   * Escape and arrow keys act on the lightbox first when it is open. */
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (lightbox !== null) {
        if (e.key === 'Escape') {
          e.preventDefault()
          setLightbox(null)
        } else if (e.key === 'ArrowRight') {
          e.preventDefault()
          setLightbox((i) => (i + 1) % galleryItems.length)
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault()
          setLightbox((i) => (i - 1 + galleryItems.length) % galleryItems.length)
        }
        return
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight') {
        go(1)
      } else if (e.key === 'ArrowLeft') {
        go(-1)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const detail = project ? projectDetails[project.id] || academicDetails[project.id] : null
  const sections = project
    ? [
        ...(detail ? detail.sections : fallbackSections(project)),
        ...(galleryItems ? [{ type: 'gallery', title: 'Project Visuals', items: galleryItems }] : [])
      ]
    : []
  const levelName = project && project.level ? levelNameOf(project.level) : ''
  const meta = detail
    ? detail.meta
    : project
      ? [
          ...(levelName ? [`🏷️ Level ${project.level} · ${levelName}`] : []),
          project.status === 'completed'
            ? '✅ Status: Completed'
            : project.status === 'planned'
              ? '⏳ Status: Planned'
              : `🏷️ Category: ${project.kindLabel}`
        ]
      : []
  const label = project
    ? `PROJECT ${project.index} • ${(levelName || project.kindLabel).toUpperCase()}`
    : ''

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
            className="modal-panel rp-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="rp-topbar">
              <div className="modal-head">
                <div>
                  <span className={`badge${project.kind === 'networking' ? '' : ' badge-muted'}`}>{project.kindLabel}</span>
                  <h3 id="project-modal-title">{project.title}</h3>
                </div>
                <button type="button" ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close project details">
                  <IconX width={17} height={17} />
                </button>
              </div>

              <div className="rp-toolbar">
                <button type="button" className="rp-back" onClick={onClose}>
                  <IconArrowLeft width={14} height={14} aria-hidden="true" /> Back to Portfolio
                </button>
                <span className="rp-counter" aria-live="polite">
                  Project {String(index + 1).padStart(2, '0')} of {String(list ? list.length : 1).padStart(2, '0')}
                </span>
              </div>
            </div>

            <motion.div
              className="modal-body rp-body"
              key={project.id}
              initial={{ opacity: 0, x: dir * 22 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <header className="rp-hero">
                <span className="rp-label">{label}</span>
                <h2 className="rp-title">{project.title}</h2>
                <div className="rp-meta">
                  {meta.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
                <div className="project-chips" aria-label="Technologies used">
                  {project.technologies.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </header>

              {sections.map((s) => (
                <RichSection key={s.title} section={s} project={project} onGallery={setLightbox} />
              ))}

              {project.repo?.url && (
                <a
                  className="rp-repo rp-repo-link"
                  href={project.repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconGithub width={20} height={20} />
                  <div>
                    <strong>GitHub repository</strong>
                    <span>Open the project source in a new tab</span>
                  </div>
                </a>
              )}
            </motion.div>

            {lightbox !== null && galleryItems && (
              <div className="rp-lightbox" onClick={() => setLightbox(null)} role="presentation">
                <figure
                  className="rp-lightbox-figure"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={galleryItems[lightbox].src}
                    alt={galleryItems[lightbox].caption}
                  />
                  <figcaption>{galleryItems[lightbox].caption}</figcaption>
                  <div className="rp-lightbox-controls">
                    <button
                      type="button"
                      className="rp-lightbox-btn"
                      aria-label="Previous visual"
                      onClick={() =>
                        setLightbox((i) => (i - 1 + galleryItems.length) % galleryItems.length)
                      }
                    >
                      ‹
                    </button>
                    <span className="rp-lightbox-count" aria-live="polite">
                      {lightbox + 1} / {galleryItems.length}
                    </span>
                    <button
                      type="button"
                      className="rp-lightbox-btn"
                      aria-label="Next visual"
                      onClick={() => setLightbox((i) => (i + 1) % galleryItems.length)}
                    >
                      ›
                    </button>
                    <button
                      type="button"
                      className="rp-lightbox-close"
                      onClick={() => setLightbox(null)}
                      aria-label="Close preview"
                    >
                      ✕ Close
                    </button>
                  </div>
                </figure>
              </div>
            )}

            {list && (
              <div className="modal-foot">
                <button type="button" className="btn btn-outline modal-back-btn" onClick={onClose}>
                  <IconArrowLeft width={15} height={15} aria-hidden="true" /> Back to Projects
                </button>
                <div className="modal-nav">
                  <button
                    type="button"
                    className="modal-nav-btn rp-nav-btn"
                    onClick={() => go(-1)}
                    disabled={!hasPrev}
                    aria-label={prevProject ? `Previous project: ${prevProject.title}` : 'Previous project'}
                  >
                    <IconChevronLeft width={15} height={15} aria-hidden="true" />
                    <span className="rp-nav-text">
                      <small>Prev Project</small>
                      {prevProject && <strong>{prevProject.title}</strong>}
                    </span>
                  </button>
                  <span className="modal-counter" aria-live="polite">
                    {index + 1} / {list.length}
                  </span>
                  <button
                    type="button"
                    className="modal-nav-btn rp-nav-btn"
                    onClick={() => go(1)}
                    disabled={!hasNext}
                    aria-label={nextProject ? `Next project: ${nextProject.title}` : 'Next project'}
                  >
                    <span className="rp-nav-text">
                      <small>Next Project</small>
                      {nextProject && <strong>{nextProject.title}</strong>}
                    </span>
                    <IconChevronRight width={15} height={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
