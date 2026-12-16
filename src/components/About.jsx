import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { profile } from '../data/site.js'
import { GraduationCap, Network, Terminal, MapPin } from 'lucide-react'
import { ICON_COLORS } from '../data/lucideIcons.js'

const facts = [
  {
    icon: GraduationCap,
    iconName: 'GraduationCap',
    label: 'Education',
    lines: [profile.education.degree, profile.education.university, `Graduated ${profile.education.graduation}`]
  },
  {
    icon: Network,
    iconName: 'Network',
    label: 'Professional focus',
    lines: profile.focus
  },
  {
    icon: Terminal,
    iconName: 'Terminal',
    label: 'Learning through',
    lines: profile.learningThrough
  },
  {
    icon: MapPin,
    iconName: 'MapPin',
    label: 'Based in',
    lines: [profile.location]
  }
]

export default function About() {
  return (
    <section id="about" className="section" aria-label="About me">
      <div className="container">
        <SectionHeader number="01 /" kicker="About" title="About me" center />

        <div className="about-grid">
          <Reveal>
            <div className="about-copy">
              {profile.aboutParagraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p className="about-note">
                <Network width={14} height={14} aria-hidden="true" data-icon="Network"
                  style={{ color: ICON_COLORS.Network }} />
                Networking first · Cybersecurity as a supporting skill
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <dl className="about-facts">
              {facts.map((f) => (
                <div key={f.label} className="about-fact">
                  <span className="about-fact-icon" aria-hidden="true">
                    <f.icon width={18} height={18} data-icon={f.iconName}
                      style={{ color: ICON_COLORS[f.iconName] }} />
                  </span>
                  <div>
                    <dt>{f.label}</dt>
                    <dd>
                      {f.lines.map((line) => (
                        <span key={line} className="about-fact-line">
                          {line}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
