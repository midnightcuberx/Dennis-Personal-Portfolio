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

/** Three brightness levels, each drawn as a single path. */
const LEVELS = [0.18, 0.28, 0.4]

/**
 * Thin streaks of reflected light on still water. Static, and drawn as three
 * paths (one per brightness) instead of one element per streak, to keep the
 * scene cheap to paint.
 */
const Ripples: React.FC<RipplesProps> = ({ x, y, width, height, count = 26, seed = 7 }) => {
  const rand = seededRandom(seed)
  const paths = LEVELS.map(() => '')
  for (let i = 0; i < count; i++) {
    const w = r1(20 + rand() * 90)
    const sx = r1(x + rand() * (width - w))
    const sy = r1(y + rand() * height)
    paths[i % LEVELS.length] += `M${sx} ${sy}h${w}v1.2h${-w}Z`
  }
  return (
    <g className="fill-dusk-gold">
      {paths.map((d, i) => (
        <path key={i} d={d} opacity={LEVELS[i]} />
      ))}
    </g>
  )
}

export default Ripples
