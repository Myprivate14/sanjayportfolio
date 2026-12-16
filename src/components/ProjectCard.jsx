import { useCallback, useRef } from 'react'
import TopologyPlaceholder from './TopologyPlaceholder.jsx'
import { IconGithub, IconEye } from './icons.jsx'
import { networkingLevels } from '../data/projects.js'
import TechSymbol from './TechSymbol.jsx'

const levelName = (n) => networkingLevels.find((l) => l.level === n)?.name || ''

/* Project card (spec): number · title · difficulty level · status ·
 * short technical description · technologies · View Details button.
 * Cursor spotlight is rAF-throttled and disabled for touch users. */
export default function ProjectCard({ project, featured = false, onOpen }) {
  const cardRef = useRef(null)
  const rafRef = useRef(null)

  const onPointerMove = useCallback((e) => {
    if (e.pointerType === 'touch') return
    if (rafRef.current) return
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null
      const el = cardRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      el.style.setProperty('--my', `${e.clientY - rect.top}px`)
      el.style.setProperty('--spot', '1')
    })
  }, [])

  const onPointerLeave = useCallback(() => {
    const el = cardRef.current
    if (el) el.style.setProperty('--spot', '0')
  }, [])

  const shown = featured ? 5 : 4
  const extra = project.technologies.length - shown
  const hasRepo = Boolean(project.repo?.url)
  const status =
    project.status === 'completed'
      ? { label: 'Completed', cls: 'status-completed' }
      : project.status === 'planned'
        ? { label: 'Planned', cls: 'status-planned' }
        : null

  return (
    <article
      ref={cardRef}
      className={`card project-card spotlight${project.status === 'completed' ? ' card-completed' : ''}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="project-card-top">
        <span className="project-num" aria-label={`Project number ${project.index}`}>
          {project.index}
        </span>
        {status && <span className={`status-pill ${status.cls}`}>{status.label}</span>}
      </div>

      <h3 className="project-title-top">{project.title}</h3>

      {project.level ? (
        <span className={`level-badge level-badge-l${project.level}`}>
          LEVEL {project.level} · {levelName(project.level)}
        </span>
      ) : (
        <span className="badge badge-muted">{project.kindLabel}</span>
      )}

      <p className="project-summary">{project.summary}</p>

      <div className="project-techs" aria-label="Technologies used">
        {project.technologies.slice(0, shown).map((t) => (
          <span key={t} className="btn-chip">
            <TechSymbol tech={t} />
            {t}
          </span>
        ))}
        {extra > 0 && <span className="btn-chip chip-more">+{extra} more</span>}
      </div>

      <div className="project-media">
        {project.image ? (
          <img
            src={project.image}
            alt={`Project visual for ${project.title}`}
            loading="lazy"
            decoding="async"
          />
        ) : project.blankMedia ? (
          /* Clean empty plate awaiting a real screenshot upload */
          <div
            className="project-media-blank"
            role="img"
            aria-label={`Media placeholder for ${project.title} — screenshot pending upload`}
          >
            <span className="media-blank-id">{project.kindLabel}</span>
            <span className="media-blank-title">{project.title}</span>
          </div>
        ) : (
          <TopologyPlaceholder seed={project.topologySeed || project.index.charCodeAt(0) * 7} />
        )}
      </div>

      <button
        type="button"
        className="card-eye"
        onClick={() => onOpen(project)}
        aria-haspopup="dialog"
        aria-label={`View details of ${project.title}`}
      >
        <IconEye width={16} height={16} aria-hidden="true" /> View Details
      </button>

      {/* Real repository link only — renders once a repo URL exists. */}
      {hasRepo && (
        <div className="project-foot">
          <a
            className="repo-link"
            href={project.repo.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open GitHub repository for ${project.title}`}
          >
            <IconGithub width={14} height={14} aria-hidden="true" /> GitHub
          </a>
        </div>
      )}
    </article>
  )
}
