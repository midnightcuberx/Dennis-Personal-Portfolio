'use client'

import React, { useRef } from 'react'
import { useElementSize } from '@/hooks/useElementSize'
import { useScrollDrawnPath } from '@/hooks/useScrollDrawnPath'
import { useBraidStrands } from '@/hooks/useBraidStrands'
import { buildThreadPath } from '@/utils/threadPath'

/**
 * A glowing red cord of two braided strands that winds down its parent
 * and draws itself in as you scroll. The parent must be `relative`.
 */
const RedThread: React.FC = () => {
  const { ref, width, height } = useElementSize<HTMLDivElement>()
  const glowRef = useRef<SVGPathElement>(null)
  const strandARef = useRef<SVGPathElement>(null)
  const strandBRef = useRef<SVGPathElement>(null)

  const d = buildThreadPath(width, height)
  // The glow path doubles as the centre line the strands are braided around
  const [strandA, strandB] = useBraidStrands(glowRef, d)

  useScrollDrawnPath(ref, [glowRef, strandARef, strandBRef], strandA)

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 pointer-events-none overflow-x-clip">
      {height > 0 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="block overflow-visible"
        >
          <defs>
            <filter id="thread-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          <path
            ref={glowRef}
            d={d}
            className="fill-none stroke-thread/50 [stroke-width:14] [stroke-linecap:round]"
            filter="url(#thread-glow)"
          />
          <path
            ref={strandBRef}
            d={strandB}
            className="fill-none stroke-[#c81e45] [stroke-width:2.2] [stroke-linecap:round] [stroke-linejoin:round]"
          />
          <path
            ref={strandARef}
            d={strandA}
            className="fill-none stroke-[#ff6b84] [stroke-width:2.2] [stroke-linecap:round] [stroke-linejoin:round]"
          />
        </svg>
      )}
    </div>
  )
}

export default RedThread
