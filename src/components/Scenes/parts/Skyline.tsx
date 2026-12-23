import React from 'react'
import { r1, seededRandom } from '@/utils/seededRandom'

interface SkylineProps {
  from: number
  to: number
  /** Ground line the buildings stand on */
  baseY: number
  seed: number
  minHeight?: number
  maxHeight?: number
  minWidth?: number
  maxWidth?: number
  /** Share of buildings with a pitched roof (0–1) */
  pitched?: number
  /** Chance each building has lit windows (0–1) */
  litChance?: number
  /** Shrink buildings towards both ends so the row rises and falls naturally */
  taper?: boolean
  className?: string
}

/** A row of generated building silhouettes with a few softly flickering windows. */
const Skyline: React.FC<SkylineProps> = ({
  from,
  to,
  baseY,
  seed,
  minHeight = 16,
  maxHeight = 56,
  minWidth = 14,
  maxWidth = 40,
  pitched = 0.55,
  litChance = 0.55,
  taper = false,
  className = 'fill-scene-near',
}) => {
  const rand = seededRandom(seed)
  const buildings: React.ReactNode[] = []
  const windows: React.ReactNode[] = []

  for (let x = from, i = 0; x < to; i++) {
    const w = minWidth + rand() * (maxWidth - minWidth)
    const t = (x + w / 2 - from) / (to - from)
    const envelope = taper ? 0.3 + 0.7 * Math.sin(Math.PI * Math.min(1, Math.max(0, t))) : 1
    const h = Math.max(7, (minHeight + rand() * (maxHeight - minHeight)) * envelope)
    const top = baseY - h
    const hasRoof = rand() < pitched
    // Skip anything that would poke past the end of the row
    if (x + w > to) break

    buildings.push(<rect key={`b${i}`} x={r1(x)} y={r1(top)} width={r1(w)} height={r1(h + 1)} />)
    if (hasRoof) {
      const peak = top - w * 0.42
      buildings.push(
        <polygon
          key={`r${i}`}
          points={`${r1(x - 2)},${r1(top)} ${r1(x + w / 2)},${r1(peak)} ${r1(x + w + 2)},${r1(top)}`}
        />,
      )
    }

    if (rand() < litChance) {
      const count = 1 + Math.floor(rand() * Math.min(4, h / 14))
      for (let j = 0; j < count; j++) {
        const wx = x + 3 + rand() * Math.max(1, w - 9)
        const wy = top + 5 + rand() * Math.max(1, h - 14)
        const delay = r1(rand() * 7)
        // Only every third window flickers: each animated SVG element repaints
        // the whole scene, and a few flickers read the same as many
        const flickers = (i + j) % 3 === 0
        windows.push(
          <rect
            key={`w${i}-${j}`}
            x={r1(wx)}
            y={r1(wy)}
            width={3}
            height={4}
            rx={0.5}
            className={
              flickers ? 'fill-window animate-flicker motion-reduce:animate-none' : 'fill-window opacity-90'
            }
            style={flickers ? { animationDelay: `${delay}s` } : undefined}
          />,
        )
      }
    }

    x += w + rand() * 3
  }

  return (
    <g>
      <g className={className}>{buildings}</g>
      <g>{windows}</g>
    </g>
  )
}

export default Skyline
