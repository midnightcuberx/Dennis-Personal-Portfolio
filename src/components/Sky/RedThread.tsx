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
  const haloRef = useRef<SVGPathElement>(null)
  const glowRef = useRef<SVGPathElement>(null)
  const d = buildThreadPath(width, height)

  useScrollDrawnPath(ref, [lineRef, glowRef, haloRef], d)

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 pointer-events-none overflow-x-clip">
      {height > 0 && (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block overflow-visible">
          {/* Glow from layered translucent strokes: a blur filter here would be
              re-rendered over the whole page-tall SVG on every scroll frame */}
          <path
            ref={haloRef}
            d={d}
            className="fill-none stroke-thread/10 [stroke-width:16] [stroke-linecap:round]"
          />
          <path
            ref={glowRef}
            d={d}
            className="fill-none stroke-thread/25 [stroke-width:7] [stroke-linecap:round]"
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
