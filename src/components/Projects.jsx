import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import ProjectCard from './ProjectCard.jsx'
import AcademicCard from './AcademicCard.jsx'
import { networkingProjects, cybersecurityProjects, academicProjects, networkingLevels } from '../data/projects.js'
import { publications } from '../data/publications.js'

function ProjectSection({ id, number, kicker, title, description, projects, featured, onOpen }) {
  return (
    <section id={id} className={`section projects-section${featured ? ' projects-featured' : ''}`} aria-label={title}>
      <div className="container">
        <SectionHeader number={number} kicker={kicker} title={title} description={description} center />
        <div className={`projects-grid${featured ? ' projects-grid-featured' : ''}`}>
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.1}>
              <ProjectCard project={project} featured={featured} onOpen={(p) => onOpen(p, projects)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function NetworkingProjects({ onOpen }) {
  /* Exactly19 projects in the mandated sequence: four level groups for the
   * ten completed projects, then the further nine after them. */
  const groups = [
    ...networkingLevels.map((l) => ({
      key: `level-${l.level}`,
      tag: `LEVEL ${l.level}`,
      name: l.name,
      further: false,
      projects: networkingProjects.filter((p) => p.level === l.level)
    })),
    {
      key: 'further',
      tag: 'PROJECTS 11 – 19',
      name: 'Further Networking Projects',
      further: true,
      projects: networkingProjects.filter((p) => p.level === null)
    }
  ]

  return (
    <section id="networking-projects" className="section projects-section projects-featured" aria-label="Networking Projects">
      <div className="container">
        <SectionHeader
          number="03 /"
          kicker="Primary Work"
          title="Networking Projects"
          description="Nineteen projects arranged from networking foundations through to service-provider and enterprise architecture — the first ten completed, the rest planned next."
          center
        />
        {groups.map((g) => (
          <div key={g.key} className={`level-group${g.further ? ' level-group-further' : ''}`}>
            <h3 className="level-head">
              <span className={`level-tag${g.further ? ' level-tag-further' : ''}`}>{g.tag}</span>
              <span className="level-name">{g.name}</span>
            </h3>
            <div className="projects-grid projects-grid-featured">
              {g.projects.map((project, i) => (
                <Reveal key={project.id} delay={(i % 2) * 0.1}>
                  <ProjectCard project={project} featured onOpen={(p) => onOpen(p, networkingProjects)} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function CybersecurityProjects({ onOpen }) {
  return (
    <ProjectSection
      id="cybersecurity-projects"
      number="04 /"
      kicker="Secondary Focus"
      title="Cybersecurity Projects"
      description="A complementary collection of practical security and OSINT exercises built alongside my core networking training."
      projects={cybersecurityProjects}
      onOpen={onOpen}
    />
  )
}

/* Publication status badge — honest Completed / Ongoing states. */
function PublicationStatus({ status }) {
  if (status === 'Completed') return <span className="badge badge-completed">Completed</span>
  if (status === 'Ongoing') return <span className="badge badge-ongoing">Ongoing</span>
  return <span className="badge badge-pending">Status pending confirmation</span>
}

function PublicationEntry({ paper, index }) {
  const hasLink = Boolean(paper.url || paper.pdf)
  const linkHref = paper.pdf || paper.url

  return (
    <Reveal delay={index * 0.08}>
      <article className="publication-entry">
        <div className="publication-index mono" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </div>
        <div className="publication-main">
          <div className="publication-meta">
            <PublicationStatus status={paper.status} />
          </div>
          <h3>{paper.title}</h3>

          <ul className="publication-points">
            {paper.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>

          <div className="publication-foot">
            <div className="publication-techs" aria-label="Technologies used">
              {paper.technologies.map((t) => (
                <span key={t} className="btn-chip">
                  {t}
                </span>
              ))}
            </div>
            <div className="publication-actions">
              {hasLink ? (
                <a className="view-details-btn" href={linkHref} target="_blank" rel="noopener noreferrer">
                  View Paper
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ) : (
                <span className="repo-pending" title="Paper PDF / URL pending">
                  View Paper — pending
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function ResearchPublications() {
  return (
    <section id="research" className="section research-section" aria-label="Research and Publications">
      <div className="container">
        <SectionHeader
          number="07 /"
          kicker="Research"
          title="Research & Publications"
          description="Two completed research papers in fake news and deepfake detection, plus ongoing OSINT research — each with the techniques used and current status." center />
        <div className="publications-list">
          {publications.map((paper, i) => (
            <PublicationEntry key={paper.id} paper={paper} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function AcademicProjects({ onOpen }) {
  /* Two completed AI research projects — distinct identities:
   * 📰 Fake News (cyan) then 🎭 Deepfake (violet). */
  return (
    <section id="academic-projects" className="section projects-section" aria-label="Academic Projects">
      <div className="container">
        <SectionHeader
          number="05 /"
          kicker="University"
          title="Academic Projects"
          description="Applied machine learning work completed during my B.Tech Computer Science & Engineering programme."
          center
        />
        <div className="acad-grid">
          {academicProjects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1}>
              <AcademicCard project={project} onOpen={(p) => onOpen(p, academicProjects)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
