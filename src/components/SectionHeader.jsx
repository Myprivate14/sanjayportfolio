import Reveal from './Reveal.jsx'

export default function SectionHeader({ number, kicker, title, lead, note, center = false }) {
  return (
    <Reveal className={`section-head${center ? ' center' : ''}`}>
      <p className="kicker">
        <span className="kicker-num">{number}</span> {kicker}
      </p>
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
      {note && (
        <p className="section-note">
          {note}
        </p>
      )}
    </Reveal>
  )
}
