import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'
import { mulberry32 } from '../lib/rand.js'

/* Hero background: a subtle animated network topology rendered as SVG.
 * - Nodes are laid out on a jittered grid (deterministic, seeded).
 * - Each node links to its nearest neighbours.
 * - Small glowing packets travel along the links (SMIL animateMotion).
 * - With prefers-reduced-motion, packets and pulses are removed entirely. */

const W = 1440
const H = 860

function buildTopology(seed) {
  const rand = mulberry32(seed)
  const nodes = []
  const cols = 7
  const rows = 5
  const cellW = W / (cols - 1)
  const cellH = H / (rows - 1)
  let id = 0

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (rand() < 0.18 && nodes.length > 8) continue // random thinning
      nodes.push({
        id: id++,
        x: Math.min(W - 14, Math.max(14, c * cellW + (rand() - 0.5) * cellW * 0.7)),
        y: Math.min(H - 14, Math.max(14, r * cellH + (rand() - 0.5) * cellH * 0.7)),
        hub: rand() < 0.16,
        pulseDelay: (rand() * 4.8).toFixed(2)
      })
    }
  }

  // Link every node to its two nearest neighbours (deduplicated).
  const seen = new Set()
  const links = []
  nodes.forEach((n, i) => {
    const near = nodes
      .map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
    near.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`
      if (seen.has(key)) return
      seen.add(key)
      const m = nodes[j]
      links.push({
        a: n,
        b: m,
        backbone: n.hub || m.hub
      })
    })
  })

  // Packets: pick a subset of links to carry travelling packets.
  const chosen = []
  const used = new Set()
  while (chosen.length < Math.min(14, links.length)) {
    const idx = Math.floor(rand() * links.length)
    if (used.has(idx)) continue
    used.add(idx)
    const l = links[idx]
    const flip = rand() > 0.5
    chosen.push({
      id: `pkt-${idx}`,
      path: flip ? `M ${l.b.x} ${l.b.y} L ${l.a.x} ${l.a.y}` : `M ${l.a.x} ${l.a.y} L ${l.b.x} ${l.b.y}`,
      dur: (5.5 + rand() * 5).toFixed(2),
      begin: (-rand() * 12).toFixed(2)
    })
  }

  return { nodes, links, packets: chosen }
}

export default function NetworkTopology() {
  const reduceMotion = useReducedMotion()
  const { nodes, links, packets } = useMemo(() => buildTopology(20260214), [])

  return (
    <svg
      className="topo"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="packetGlow" r="50%">
          <stop offset="0%" stopColor="#38e1ff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#38e1ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g>
        {links.map((l, i) => (
          <line
            key={i}
            className={`link${l.backbone ? ' backbone' : ''}`}
            x1={l.a.x}
            y1={l.a.y}
            x2={l.b.x}
            y2={l.b.y}
          />
        ))}
      </g>

      <g>
        {nodes.map((n) => (
          <g key={n.id} className={n.hub ? 'hub' : undefined}>
            {n.hub && (
              <circle className="halo" cx={n.x} cy={n.y} r={11} style={{ animationDelay: `${n.pulseDelay}s` }} />
            )}
            <circle className="core" cx={n.x} cy={n.y} r={n.hub ? 3.4 : 2.1} opacity={n.hub ? 0.95 : 0.7} />
          </g>
        ))}
      </g>

      {!reduceMotion && (
        <g>
          {packets.map((p) => (
            <g key={p.id}>
              <circle r={4.4} fill="url(#packetGlow)" opacity={0.55}>
                <animateMotion dur={`${p.dur}s`} begin={`${p.begin}s`} repeatCount="indefinite" path={p.path} />
              </circle>
              <circle r={1.5} fill="#bdf3ff" opacity={0.9}>
                <animateMotion dur={`${p.dur}s`} begin={`${p.begin}s`} repeatCount="indefinite" path={p.path} />
              </circle>
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}
