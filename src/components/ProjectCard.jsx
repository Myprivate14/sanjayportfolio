import { useCallback, useRef } from 'react'
import TopologyPlaceholder from './TopologyPlaceholder.jsx'
import { IconArrowRight, IconGithub } from './icons.jsx'

/* Project card: title on top → related points → technologies as buttons →
 * image placeholder → View Details below the image.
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
  const points = project.points || [project.summary]

  return (
    <article
      ref={cardRef}
      className="card project-card spotlight"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <h3 className="project-title-top">{project.title}</h3>

      <div className="project-card-top">
        <span className={`badge${project.kind === 'cyber' || project.kind === 'academic' ? ' badge-muted' : ''}`}>
          {project.kindLabel}
        </span>
        <span className="project-index">
          {project.kind === 'networking' ? 'NP' : project.kind === 'cyber' ? 'SP' : 'AP'}-{project.index}
        </span>
      </div>

      <ul className="point-list">
        {points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>

      <div className="project-techs" aria-label="Technologies used">
        {project.technologies.slice(0, shown).map((t) => (
          <span key={t} className="btn-chip">
            {t}
          </span>
        ))}
        {extra > 0 && <span className="btn-chip chip-more">+{extra} more</span>}
      </div>

      <div className="project-media">
        {project.image ? (
          <img
            src={project.image}
            alt={`Topology screenshot for ${project.title}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <TopologyPlaceholder seed={project.topologySeed || project.index.charCodeAt(0) * 7} />
        )}
      </div>

      <div className="project-foot">
        <button
          type="button"
          className="view-details-btn"
          onClick={() => onOpen(project)}
          aria-haspopup="dialog"
          aria-label={`View details of ${project.title}`}
        >
          View Details <IconArrowRight width={15} height={15} aria-hidden="true" />
        </button>
        {hasRepo ? (
          <a
            className="repo-link"
            href={project.repo.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open GitHub repository for ${project.title}`}
          >
            <IconGithub width={14} height={14} aria-hidden="true" /> GitHub
          </a>
        ) : (
          <span className="repo-pending" title={project.repo?.note || 'GitHub repository link pending'}>
            <IconGithub width={13} height={13} aria-hidden="true" /> GitHub — pending
          </span>
        )}
      </div>
    </article>
  )
}
