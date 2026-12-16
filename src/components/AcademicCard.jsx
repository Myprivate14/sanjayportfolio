import { IconEye } from './icons.jsx'
import TechSymbol from './TechSymbol.jsx'
import Sym from './Sym.jsx'

/* Academic project card — clean and simple like every other card:
 * 📰 cyan accent for Fake News, 🎭 violet accent for Deepfake.
 * Anatomy: number · status · emoji · title · category · description ·
 * reported result · tech · View Details. No background patterns. */

export default function AcademicCard({ project, onOpen }) {
  const accent = project.accent === 'violet' ? 'acad-violet' : 'acad-cyan'
  return (
    <article className={`card acad-card ${accent}`}>
      <div className="project-card-top">
        <span className="project-num" aria-label={`Project number ${project.index}`}>
          {project.index}
        </span>
        <span className="status-pill status-completed">Completed</span>
      </div>

      <span className="acad-emoji" aria-hidden="true">
        <Sym value={project.emoji} size={30} />
      </span>

      <h3 className="project-title-top">{project.title}</h3>

      <span className="acad-category">{project.category}</span>

      <p className="project-summary">{project.summary}</p>

      {project.result && (
        <p className="acad-result">
          <span className="acad-result-icon" aria-hidden="true">📊</span>
          {project.result}
        </p>
      )}

      <div className="project-techs" aria-label="Technologies used">
        {project.technologies.slice(0, 4).map((t) => (
          <span key={t} className="btn-chip">
            <TechSymbol tech={t} noLucide />
            {t}
          </span>
        ))}
        {project.technologies.length > 4 && (
          <span className="btn-chip chip-more">+{project.technologies.length - 4} more</span>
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
    </article>
  )
}
