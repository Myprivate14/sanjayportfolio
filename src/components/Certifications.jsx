import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { certifications } from '../data/experience.js'
import { IconAward, IconExternal } from './icons.jsx'

export default function Certifications() {
  return (
    <section id="certifications" className="section" aria-label="Certifications">
      <div className="container">
        <SectionHeader
          number="10 /"
          kicker="Credentials"
          title="Certifications & training"
          lead="Completed courses and certifications across networking, cloud and security fundamentals."
        />

        <div className="cert-grid">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.05}>
              <article className="card cert-item">
                <div className="cert-icon">
                  <IconAward width={20} height={20} />
                </div>
                <div>
                  <h3>{c.name}</h3>
                  <p className="cert-issuer">{c.issuer}</p>
                  <div className="cert-foot">
                    <span className="cert-type">{c.type}</span>
                    {c.url ? (
                      <a
                        className="link-btn"
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Verify credential <IconExternal width={14} height={14} />
                      </a>
                    ) : (
                      <span className="cert-pending">⚠ {c.note}</span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="cert-footnote">
            Credential URLs will be added here only after each certificate link has been verified — no links are invented.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
