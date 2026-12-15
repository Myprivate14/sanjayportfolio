import { profile, footerNote } from '../data/site.js'
import { IconArrowUp } from './icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
        <p className="footer-note">{footerNote}</p>
        <a className="footer-top" href="#home">
          Back to top <IconArrowUp width={14} height={14} />
        </a>
      </div>
    </footer>
  )
}
