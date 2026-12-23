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

/**
 * A soft, bumpy band of tree tops that hides hard edges along a shore or ridge.
 * Drawn as ONE path of circles rather than hundreds of <circle> elements, which
 * is much cheaper for the browser to lay out and paint.
 */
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
  let d = `M${from} ${baseY - 2}H${to}V${baseY + 0.5}H${from}Z`
  for (let x = from; x < to; ) {
    const r = r1(minSize + rand() * (maxSize - minSize))
    const cx = r1(x)
    const cy = r1(baseY - r * 0.4)
    // A full circle as two arcs
    d += `M${r1(cx - r)} ${cy}a${r} ${r} 0 1 0 ${r1(r * 2)} 0a${r} ${r} 0 1 0 ${r1(-r * 2)} 0`
    x += r * (0.9 + rand() * 0.8)
  }
  return <path d={d} className={className} />
}

export default Treeline
