import React from 'react'

interface OverheadWiresProps {
  /** x positions of the poles */
  poles: number[]
  /** Ground level the poles stand on */
  groundY: number
  /** Height of the wire attachment points */
  topY: number
  /** Where the wires start and end (they run off past the outer poles) */
  from: number
  to: number
}

/** Utility poles with sagging wires strung between them and off both ends. */
const OverheadWires: React.FC<OverheadWiresProps> = ({ poles, groundY, topY, from, to }) => {
  const points = [from, ...poles, to]
  const sag = 22
  return (
    <g>
      {poles.map((px) => (
        <g key={px} className="fill-scene-near">
          <rect x={px - 2.5} y={topY - 10} width={5} height={groundY - topY + 10} />
          <rect x={px - 26} y={topY} width={52} height={3} />
          <rect x={px - 18} y={topY + 14} width={36} height={2} />
        </g>
      ))}
      <g className="fill-none stroke-scene-near [stroke-width:1.2]">
        {points.slice(1).map((x2, i) => {
          const x1 = points[i]
          const mid = (x1 + x2) / 2
          return (
            <g key={x2}>
              <path d={`M${x1} ${topY + 1} Q ${mid} ${topY + 1 + sag}, ${x2} ${topY + 1}`} />
              <path d={`M${x1} ${topY + 15} Q ${mid} ${topY + 15 + sag * 0.8}, ${x2} ${topY + 15}`} />
            </g>
          )
        })}
      </g>
    </g>
  )
}

export default OverheadWires
