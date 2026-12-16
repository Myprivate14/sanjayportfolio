import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { training, volunteer } from '../data/experience.js'
import { IconGraduation, IconUsers } from './icons.jsx'

export function Training() {
  return (
    <section id="training" className="section" aria-label="Training">
      <div className="container">
        <SectionHeader number="08 /" kicker="Development" title="Training" center />

        <Reveal>
          <article className="card xp-card">
            <div className="xp-icon">
              <IconGraduation width={22} height={22} />
            </div>
            <div>
              <div className="xp-head">
                <h3>{training.title}</h3>
                <span className="badge">{training.type}</span>
              </div>
              <p className="xp-org">{training.org}</p>
              <div className="xp-meta">
                <span>Duration: {training.duration}</span>
                <span>Start: {training.period}</span>
              </div>
              <ul className="xp-bullets">
                {training.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="xp-note">{training.note}</p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

export function Volunteer() {
  return (
    <section id="volunteer" className="section section-alt" aria-label="Volunteer experience">
      <div className="container">
        <SectionHeader
          number="09 /"
          kicker="Community"
          title="Volunteer experience"
          lead="Unpaid community engagement focused on cybercrime awareness and public-source research." center />

        <Reveal>
          <article className="card xp-card">
            <div className="xp-icon muted">
              <IconUsers width={22} height={22} />
            </div>
            <div>
              <div className="xp-head">
                <h3>{volunteer.title}</h3>
                <span className="badge badge-muted">{volunteer.type}</span>
              </div>
              <p className="xp-org">{volunteer.org}</p>
              <div className="xp-meta">
                <span>{volunteer.period}</span>
              </div>
              <ul className="xp-bullets">
                {volunteer.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="xp-note warn">{volunteer.disclaimer}</p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
