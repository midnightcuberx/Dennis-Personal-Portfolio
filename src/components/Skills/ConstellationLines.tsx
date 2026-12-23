import React from 'react'
import { STAR_STAGGER, type StarPoint } from './skills'

/** Faint lines joining consecutive stars, drawn in once the parent Reveal is visible. */
const ConstellationLines: React.FC<{ points: StarPoint[] }> = ({ points }) => (
  <svg
    aria-hidden
    className="absolute inset-0 size-full overflow-visible"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
  >
    {points.slice(1).map(([x2, y2], i) => {
      const [x1, y1] = points[i]
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          style={{ transitionDelay: `${300 + i * STAR_STAGGER}ms` }}
          className="stroke-starlight/55 [stroke-width:1] [stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-[1600ms] group-data-[visible=true]/reveal:[stroke-dashoffset:0] motion-reduce:[stroke-dashoffset:0]"
        />
      )
    })}
  </svg>
)

export default ConstellationLines
