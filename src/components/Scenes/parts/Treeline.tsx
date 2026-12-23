import React from 'react'
import { r1, seededRandom } from '@/utils/seededRandom'

interface TreelineProps {
  from: number
  to: number
  /** Ground line the trees sit on */
  baseY: number
  seed?: number
  minSize?: number
  maxSize?: number
  className?: string
}

/** A soft, bumpy band of tree tops that hides hard edges along a shore or ridge. */
const Treeline: React.FC<TreelineProps> = ({
  from,
  to,
  baseY,
  seed = 17,
  minSize = 3,
  maxSize = 9,
  className = 'fill-scene-mid',
}) => {
  const rand = seededRandom(seed)
  const crowns: React.ReactNode[] = []
  for (let x = from, i = 0; x < to; i++) {
    const r = minSize + rand() * (maxSize - minSize)
    crowns.push(<circle key={i} cx={r1(x)} cy={r1(baseY - r * 0.4)} r={r1(r)} />)
    x += r * (0.9 + rand() * 0.8)
  }
  return (
    <g className={className}>
      {crowns}
      <rect x={from} y={baseY - 2} width={to - from} height={2.5} />
    </g>
  )
}

export default Treeline
