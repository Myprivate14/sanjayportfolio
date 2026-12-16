import { lucideComponent, ICON_COLORS } from '../data/lucideIcons.js'

/* Renders a symbol marker:
 *   'lucide:IconName'      -> lucide-react icon (currentColor)
 *   'logo:images/…svg'     -> official logo (CSS mask for monochrome
 *                             glyphs, <img> for full-colour artwork)
 *   anything else          -> plain text/emoji fallback
 * Used by lab cards, lab modal and academic cards. */
const FULL_COLOUR_LOGOS = ['nmap.svg', 'zabbix.svg']

export default function Sym({ value, size = 18, className = '' }) {
  if (!value) return null

  if (value.startsWith('lucide:')) {
    const name = value.slice(7)
    const C = lucideComponent(name)
    if (!C) return null
    return (
      <C
        className={`sym-lucide ${className}`}
        size={size}
        strokeWidth={2}
        aria-hidden="true"
        data-icon={name}
        style={{ color: ICON_COLORS[name] }}
      />
    )
  }

  if (value.startsWith('logo:')) {
    const src = value.slice(5)
    const file = src.split('/').pop()
    if (FULL_COLOUR_LOGOS.includes(file)) {
      return (
        <img
          className={`sym-logo-img ${className}`}
          src={src}
          alt=""
          aria-hidden="true"
          data-logo={file.replace('.svg', '')}
          style={{ width: size, height: size }}
        />
      )
    }
    return (
      <span
        className={`sym-logo ${className}`}
        aria-hidden="true"
        data-logo={file.replace('.svg', '')}
        style={{
          width: size,
          height: size,
          WebkitMaskImage: `url(${src})`,
          maskImage: `url(${src})`
        }}
      />
    )
  }

  return (
    <span className={`sym-emoji ${className}`} aria-hidden="true">
      {value}
    </span>
  )
}
