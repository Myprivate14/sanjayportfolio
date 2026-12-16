import { academicWorkflows } from '../data/academicDetails.js'

/* Illustrative workflow diagram — a labelled chain of stages from the
 * academic documentation. Explicitly NOT a screenshot or experimental
 * evidence (caption says so on every render). Responsive: the chain
 * wraps on narrow screens instead of overflowing. */
export default function WorkflowDiagram({ kind }) {
  const wf = academicWorkflows[kind]
  if (!wf) return null

  return (
    <figure className={`wf wf-${wf.accent}`}>
      <div className="wf-chain" role="list" aria-label="Workflow stages">
        {wf.nodes.map((n, i) => (
          <span key={n.label} className="wf-item" role="listitem">
            <span className="wf-node">
              <span className="wf-icon" aria-hidden="true">{n.icon}</span>
              <span className="wf-label">{n.label}</span>
            </span>
            {i < wf.nodes.length - 1 && (
              <span className="wf-arrow" aria-hidden="true">→</span>
            )}
          </span>
        ))}
      </div>
      <figcaption className="wf-caption">{wf.caption}</figcaption>
    </figure>
  )
}
