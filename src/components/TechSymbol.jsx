import { maskedLogos, imageLogos } from '../data/techLogos.js'
import { TECH_LUCIDE, ICON_COLORS, lucideComponent } from '../data/lucideIcons.js'
import { techSymbol } from '../data/techSymbols.js'

/* Accurate symbol for a tool/technology on chips:
 * 1. official logo (monochrome mask / full-colour img), then
 * 2. lucide-react icon (user-mandated concept mapping), then
 * 3. relevant concept emoji fallback, else nothing.
 * Used by project cards, academic cards and modal chip sections. */
export default function TechSymbol({ tech, noLucide = false }) {
  const masked = maskedLogos[tech]
  if (masked) {
    return (
      <span
        className="chip-logo"
        aria-hidden="true"
        data-logo={masked.split('/').pop().replace('.svg', '')}
        style={{
          WebkitMaskImage: `url(${masked})`,
          maskImage: `url(${masked})`
        }}
      />
    )
  }

  const img = imageLogos[tech]
  if (img) {
    return (
      <img
        className="chip-logo-img"
        src={img}
        alt=""
        aria-hidden="true"
        data-logo={img.split('/').pop().replace('.svg', '')}
        loading="lazy"
      />
    )
  }

  const lucideName = noLucide ? null : TECH_LUCIDE[tech]
  const C = lucideName ? lucideComponent(lucideName) : null
  if (C) {
    return (
      <C
        className="chip-lucide"
        size={13}
        strokeWidth={2}
        aria-hidden="true"
        data-icon={lucideName}
        style={{ color: ICON_COLORS[lucideName] }}
      />
    )
  }

  const sym = techSymbol(tech)
  return sym ? (
    <span className="chip-sym" aria-hidden="true">
      {sym}
    </span>
  ) : null
}
