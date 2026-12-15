import { useState } from 'react'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { profile } from '../data/site.js'
import { IconArrowRight, IconCheck, IconCopy, IconGithub, IconLinkedin, IconMail } from './icons.jsx'

const cards = [
  {
    icon: IconMail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false
  },
  {
    icon: IconGithub,
    label: 'GitHub',
    value: 'github.com/Myprivate14',
    href: profile.github,
    external: true
  },
  {
    icon: IconLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/sanjaykumarcs',
    href: profile.linkedin,
    external: true
  }
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section section-alt" aria-label="Contact">
      <div className="container">
        <div className="contact-grid">
          <Reveal>
            <p className="kicker">
              <span className="kicker-num">11 /</span> Contact
            </p>
            <h2 className="contact-title">Let's connect.</h2>
            <p className="section-lead contact-blurb">
              Open to Network Engineer, NOC, Network Support and IT Infrastructure roles. The fastest way to reach me is email.
            </p>
            <div className="contact-email-row">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <IconMail width={17} height={17} /> Email me
              </a>
              <button
                type="button"
                className={`copy-btn${copied ? ' copied' : ''}`}
                onClick={copyEmail}
                aria-label="Copy email address to clipboard"
              >
                {copied ? <IconCheck width={14} height={14} /> : <IconCopy width={14} height={14} />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="contact-links">
              {cards.map((c) => (
                <a
                  key={c.label}
                  className="card contact-card"
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="contact-card-icon">
                    <c.icon width={20} height={20} />
                  </span>
                  <span>
                    <span className="contact-card-label">{c.label}</span>
                    <span className="contact-card-value" style={{ display: 'block' }}>
                      {c.value}
                    </span>
                  </span>
                  <IconArrowRight className="card-arrow" width={17} height={17} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
