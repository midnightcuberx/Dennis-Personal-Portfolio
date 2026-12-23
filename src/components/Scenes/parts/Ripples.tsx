import React from 'react'
import { r1, seededRandom } from '@/utils/seededRandom'

interface RipplesProps {
  /** Water area to scatter ripples across */
  x: number
  y: number
  width: number
  height: number
  count?: number
  seed?: number
}

/**
 * Thin streaks of reflected light on still water. Static: animating dozens of
 * elements inside an SVG repaints the whole scene on every frame.
 */
const Ripples: React.FC<RipplesProps> = ({ x, y, width, height, count = 26, seed = 7 }) => {
  const rand = seededRandom(seed)
  return (
    <g className="fill-dusk-gold">
      {Array.from({ length: count }, (_, i) => {
        const w = 20 + rand() * 90
        return (
          <rect
            key={i}
            x={r1(x + rand() * (width - w))}
            y={r1(y + rand() * height)}
            width={r1(w)}
            height={1.2}
            rx={0.6}
            opacity={r1(0.15 + rand() * 0.3)}
          />
        )
      })}
    </g>
  )
}

export default Ripples
