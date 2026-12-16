/* Clean SVG topology placeholder — no grid lines. Used until the real
 * GNS3 screenshot is dropped in (set `image` on the project in
 * src/data/projects.js). Deep-navy background with soft radial lighting. */

function rng(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export default function TopologyPlaceholder({ seed = 7, caption = 'Illustrative topology diagram — placeholder' }) {
  const rand = rng(seed)
  const nodes = []
  const cols = 5
  const rows = 3
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      nodes.push({
        x: 40 + (c * 320) / (cols - 1) + (rand() - 0.5) * 36,
        y: 28 + (r * 104) / (rows - 1) + (rand() - 0.5) * 22
      })
    }
  }
  const links = []
  nodes.forEach((n, i) => {
    const next = i + 1
    if (next < nodes.length && next % cols !== 0) links.push([i, next])
    if (i + cols < nodes.length) links.push([i, i + cols])
    if (i + 1 < nodes.length && rand() > 0.55) links.push([i, i + 1])
  })

  return (
    <div className="topology-placeholder" role="img" aria-label="Topology screenshot placeholder">
      <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={`tp-bg-${seed}`} cx="50%" cy="38%" r="75%">
            <stop offset="0%" stopColor="#0d2440" />
            <stop offset="60%" stopColor="#0a1a31" />
            <stop offset="100%" stopColor="#060f22" />
          </radialGradient>
        </defs>
        <rect width="400" height="160" fill={`url(#tp-bg-${seed})`} />
        {links.map(([a, b], i) => (
          <line
            key={`l${i}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="#38e1ff"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
        ))}
        {nodes.map((n, i) => (
          <g key={`n${i}`}>
            <circle cx={n.x} cy={n.y} r="4.5" fill="#0a1a31" stroke="#38e1ff" strokeOpacity="0.7" strokeWidth="1.2" />
            <circle cx={n.x} cy={n.y} r="1.6" fill="#38e1ff" fillOpacity="0.9" />
          </g>
        ))}
      </svg>
      <span className="placeholder-label">
        <span className="mono">{caption}</span>
      </span>
    </div>
  )
}
