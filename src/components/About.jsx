import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { profile } from '../data/site.js'
import { IconGraduation, IconMapPin, IconNetwork, IconTerminal } from './icons.jsx'

const facts = [
  {
    icon: IconGraduation,
    label: 'Education',
    lines: [profile.education.degree, profile.education.university, `Graduated ${profile.education.graduation}`]
  },
  {
    icon: IconNetwork,
    label: 'Professional focus',
    lines: profile.focus
  },
  {
    icon: IconTerminal,
    label: 'Learning through',
    lines: profile.learningThrough
  },
  {
    icon: IconMapPin,
    label: 'Based in',
    lines: [profile.location]
  }
]

export default function About() {
  return (
    <section id="about" className="section" aria-label="About me">
      <div className="container">
        <SectionHeader number="01 /" kicker="About" title="About me" />

        <div className="about-grid">
          <Reveal>
            <div className="about-copy">
              {profile.aboutParagraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p className="about-note">
                <IconNetwork width={14} height={14} aria-hidden="true" />
                Networking first · Cybersecurity as a supporting skill
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <dl className="about-facts">
              {facts.map((f) => (
                <div key={f.label} className="about-fact">
                  <span className="about-fact-icon" aria-hidden="true">
                    <f.icon width={18} height={18} />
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
