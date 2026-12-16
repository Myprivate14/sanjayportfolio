import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { skillGroups, skillsFootnote } from '../data/skills.js'
import TechSymbol from './TechSymbol.jsx'
import { Network, Route, Layers, Terminal, Monitor } from 'lucide-react'

/* Group symbols = same lucide system (and palette) used by project/lab chips */
const groupIcons = {
  network: Network,
  route: Route,
  layers: Layers,
  terminal: Terminal,
  monitor: Monitor
}
const groupColors = {
  network: '#38bdf8',
  route: '#fb923c',
  layers: '#38bdf8',
  terminal: '#a78bfa',
  monitor: '#38bdf8'
}

export default function Skills() {
  return (
    <section id="skills" className="section section-alt" aria-label="Technical skills">
      <div className="container">
        <SectionHeader
          number="02 /"
          kicker="Skills"
          title="Technical skills"
          lead="Organised by practice area — built through GNS3 labs, packet analysis and self-study." center />

        <div className="projects-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          {skillGroups.map((g, i) => {
            const Icon = groupIcons[g.icon]
            return (
              <Reveal key={g.id} delay={i * 0.06}>
                <article className="card" style={{ height: '100%' }}>
                  <div className="xp-icon" style={{ marginBottom: '1.1rem', width: '44px', height: '44px' }}>
                    <Icon width={20} height={20} data-icon={g.icon === 'monitor' ? 'Monitor' : g.icon.charAt(0).toUpperCase() + g.icon.slice(1)}
                      style={{ color: groupColors[g.icon] }} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.9rem' }}>{g.title}</h3>
                  <div className="project-chips">
                    {g.skills.map((s) => (
                      <span key={s} className="chip">
                        <TechSymbol tech={s} />
                        {s}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.15}>
          <p className="cert-footnote">{skillsFootnote}</p>
        </Reveal>
      </div>
    </section>
  )
}
