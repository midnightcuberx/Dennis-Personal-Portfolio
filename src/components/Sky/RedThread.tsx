'use client'

import React, { useRef } from 'react'
import { useElementSize } from '@/hooks/useElementSize'
import { useScrollDrawnPath } from '@/hooks/useScrollDrawnPath'
import { buildThreadPath } from '@/utils/threadPath'

/**
 * A glowing red thread that winds down its parent and draws itself in as you scroll.
 * The parent must be `relative`.
 */
const RedThread: React.FC = () => {
  const { ref, width, height } = useElementSize<HTMLDivElement>()
  const lineRef = useRef<SVGPathElement>(null)
  const glowRef = useRef<SVGPathElement>(null)
  const d = buildThreadPath(width, height)

  useScrollDrawnPath(ref, [lineRef, glowRef], d)

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 pointer-events-none overflow-x-clip">
      {height > 0 && (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block overflow-visible">
          <defs>
            <filter id="thread-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
          <path
            ref={glowRef}
            d={d}
            className="fill-none stroke-thread/55 [stroke-width:8] [stroke-linecap:round]"
            filter="url(#thread-glow)"
          />
          <path
            ref={lineRef}
            d={d}
            className="fill-none stroke-thread [stroke-width:2.2] [stroke-linecap:round]"
          />
        </svg>
      )}
    </div>
  )
}

export default RedThread
