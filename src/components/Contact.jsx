import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { profile } from '../data/site.js'
import { IconCheck, IconCopy, IconDownload, IconLinkedin, IconMail } from './icons.jsx'

/* Contact — single centered column (ref: "Let's Connect"):
 * kicker · title · blurb · quick actions (Email Me / LinkedIn /
 * Download Resume) · copy-email. The old wide info cards were
 * removed on request; email + handles stay reachable via buttons. */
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
        <div className="contact-grid contact-grid-center">
          <Reveal className="contact-intro">
            <p className="kicker">
              <span className="kicker-num">11 /</span> Contact
            </p>
            <h2 className="contact-title">Let's connect.</h2>
            <p className="section-lead contact-blurb">
              Open to Network Engineer, NOC, Network Support and IT Infrastructure roles. The fastest way to reach me is email.
            </p>

            {/* Quick actions: Email Me · LinkedIn · Download Resume */}
            <div className="contact-actions" role="group" aria-label="Quick contact actions">
              <div className="contact-actions-row">
                <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                  <IconMail width={17} height={17} /> Email Me
                </a>
                <a
                  className="btn btn-linkedin"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LinkedIn profile in a new tab"
                >
                  <IconLinkedin width={17} height={17} /> LinkedIn
                </a>
              </div>
              {profile.resume.available && (
                <a
                  className="btn btn-outline contact-resume-btn"
                  href={`${import.meta.env.BASE_URL}${profile.resume.page || profile.resume.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={profile.resume.note}
                  aria-label="Open resume in a new tab"
                >
                  <IconDownload width={17} height={17} /> Download Resume
                </a>
              )}
            </div>

            <div className="contact-email-row">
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
        </div>
      </div>
    </section>
  )
}
