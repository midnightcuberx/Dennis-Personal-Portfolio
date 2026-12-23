import React from 'react'
import SceneFrame, { SCENE_BLEED } from './SceneFrame'
import Skyline from './parts/Skyline'

const W = 1440
const H = 280
const ROOF = 214
/** Full drawn extent, including scenery outside the viewBox for very wide screens */
const LEFT = -SCENE_BLEED
const SPAN = W + SCENE_BLEED * 2

/** Railing along the roof edge. */
const Railing: React.FC = () => (
  <g className="fill-scene-near">
    <rect x={LEFT} y={ROOF - 34} width={SPAN} height={3} />
    <rect x={LEFT} y={ROOF - 18} width={SPAN} height={2} />
    {Array.from({ length: Math.ceil(SPAN / 36) + 1 }, (_, i) => (
      <rect key={i} x={LEFT + i * 36} y={ROOF - 34} width={3} height={34} />
    ))}
  </g>
)

/** Water tank on stilts. */
const WaterTank: React.FC<{ x: number }> = ({ x }) => (
  <g className="fill-scene-near">
    <rect x={x} y={ROOF - 120} width={70} height={66} rx={6} />
    <polygon points={`${x - 4},${ROOF - 120} ${x + 35},${ROOF - 146} ${x + 74},${ROOF - 120}`} />
    <rect x={x + 6} y={ROOF - 54} width={5} height={54} />
    <rect x={x + 59} y={ROOF - 54} width={5} height={54} />
    <rect x={x + 6} y={ROOF - 30} width={58} height={3} />
  </g>
)

/** Antenna mast with a slowly blinking red beacon. */
const Antenna: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <g className="fill-scene-near">
      <rect x={x - 2} y={ROOF - 150} width={4} height={150} />
      <rect x={x - 22} y={ROOF - 120} width={44} height={2.5} />
      <rect x={x - 14} y={ROOF - 96} width={28} height={2} />
    </g>
    <circle
      cx={x}
      cy={ROOF - 154}
      r={9}
      className="fill-thread/40 animate-beacon motion-reduce:animate-none"
    />
    <circle cx={x} cy={ROOF - 154} r={3} className="fill-thread animate-beacon motion-reduce:animate-none" />
  </g>
)

/** Skills backdrop: looking up at the stars from a city rooftop. */
const Rooftop: React.FC<{ className?: string }> = ({ className }) => (
  <SceneFrame width={W} height={H} className={className}>
    {/* Distant city */}
    <Skyline
      from={LEFT}
      to={LEFT + SPAN}
      baseY={ROOF - 10}
      seed={41}
      minHeight={40}
      maxHeight={130}
      minWidth={26}
      maxWidth={70}
      pitched={0.1}
      litChance={0.8}
      className="fill-scene-far/80"
    />
    {/* Roof */}
    <rect x={LEFT} y={ROOF} width={SPAN} height={H - ROOF} className="fill-scene-near" />
    <Railing />
    <WaterTank x={1080} />
    <Antenna x={280} />
    {/* Only seen on very wide screens */}
    <WaterTank x={-760} />
    <Antenna x={2180} />
    {/* Rooftop units */}
    <g className="fill-scene-near">
      <rect x={520} y={ROOF - 30} width={80} height={30} rx={3} />
      <rect x={612} y={ROOF - 22} width={46} height={22} rx={3} />
    </g>
  </SceneFrame>
)

export default Rooftop
