import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import ProjectCard from './ProjectCard.jsx'
import { networkingProjects, cybersecurityProjects, academicProjects } from '../data/projects.js'
import { publications } from '../data/publications.js'

function ProjectSection({ id, number, kicker, title, description, projects, featured, onOpen }) {
  return (
    <section id={id} className={`section projects-section${featured ? ' projects-featured' : ''}`} aria-label={title}>
      <div className="container">
        <SectionHeader number={number} kicker={kicker} title={title} description={description} />
        <div className={`projects-grid${featured ? ' projects-grid-featured' : ''}`}>
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.1}>
              <ProjectCard project={project} featured={featured} onOpen={onOpen} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function NetworkingProjects({ onOpen }) {
  return (
    <ProjectSection
      id="networking-projects"
      number="03 /"
      kicker="Primary Work"
      title="Networking Projects"
      description="Hands-on lab topologies built in GNS3 and Cisco Packet Tracer, backed by practical verification with Ping, Traceroute and Wireshark."
      projects={networkingProjects}
      featured
      onOpen={onOpen}
    />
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
          number="06 /"
          kicker="Research"
          title="Research & Publications"
          description="Two completed research papers in fake news and deepfake detection, plus ongoing OSINT research — each with the techniques used and current status."
        />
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
  return (
    <ProjectSection
      id="academic-projects"
      number="07 /"
      kicker="University"
      title="Academic Projects"
      description="Applied machine learning work completed during my B.Tech Computer Science & Engineering programme."
      projects={academicProjects}
      onOpen={onOpen}
    />
  )
}
