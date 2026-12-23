import React from 'react'
import { r1, seededRandom } from '@/utils/seededRandom'

interface BlossomTreeProps {
  /** Base of the trunk */
  x: number
  y: number
  scale?: number
  seed?: number
}

const PINKS = ['#f6a9c4', '#ef8fb2', '#ffc6d8', '#e77aa3', '#fbd3e1']

/** A blossom tree: a dark trunk under a soft, gently swaying canopy of pink clusters. */
const BlossomTree: React.FC<BlossomTreeProps> = ({ x, y, scale = 1, seed = 3 }) => {
  const rand = seededRandom(seed)
  const s = scale
  const cx = x - 10 * s
  const cy = y - 150 * s

  const clusters = Array.from({ length: 46 }, (_, i) => {
    const angle = rand() * Math.PI * 2
    const dist = Math.sqrt(rand())
    return (
      <circle
        key={i}
        cx={r1(cx + Math.cos(angle) * dist * 120 * s)}
        cy={r1(cy + Math.sin(angle) * dist * 62 * s)}
        r={r1((12 + rand() * 18) * s)}
        fill={PINKS[Math.floor(rand() * PINKS.length)]}
        opacity={r1(0.65 + rand() * 0.3)}
      />
    )
  })

  return (
    <g>
      <path
        className="fill-scene-near"
        d={`M${x - 6 * s} ${y} C ${x - 4 * s} ${y - 60 * s}, ${x - 14 * s} ${y - 100 * s}, ${x - 30 * s} ${y - 140 * s}
            L ${x - 22 * s} ${y - 144 * s} C ${x - 6 * s} ${y - 112 * s}, ${x + 2 * s} ${y - 120 * s}, ${x + 26 * s} ${y - 150 * s}
            L ${x + 32 * s} ${y - 144 * s} C ${x + 10 * s} ${y - 110 * s}, ${x + 8 * s} ${y - 60 * s}, ${x + 8 * s} ${y} Z`}
      />
      {/* Still on purpose: swaying a group inside an SVG repaints the whole scene
          every frame. The falling petals on the sky canvas carry the motion. */}
      <g>{clusters}</g>
    </g>
  )
}

export default BlossomTree
