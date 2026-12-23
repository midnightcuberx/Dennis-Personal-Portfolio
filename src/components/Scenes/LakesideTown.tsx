import React from 'react'
import { cn } from '@/lib/utils'
import SceneFrame, { SCENE_BLEED } from './SceneFrame'
import Skyline from './parts/Skyline'
import Ripples from './parts/Ripples'
import Treeline from './parts/Treeline'

const W = 1440
const H = 420
/** Where the far shore meets the water */
const SHORE = 330
/** Full drawn extent, including scenery outside the viewBox for very wide screens */
const LEFT = -SCENE_BLEED
const SPAN = W + SCENE_BLEED * 2

/** One 1440-wide stretch of far hills; starts and ends at the same height so it tiles. */
const FAR_HILLS = `M0 ${SHORE} L0 215 C 160 190, 300 200, 420 235 C 520 262, 600 215, 720 205 C 860 192, 980 250, 1100 238 C 1220 226, 1330 200, 1440 215 L1440 ${SHORE} Z`

/**
 * The far shore: hamlets either side of a town, all rising and falling in height,
 * with a treeline along the water. Drawn twice (upright and mirrored in the lake).
 */
const Shore: React.FC = () => (
  <>
    <Skyline from={-1180} to={-980} baseY={SHORE} seed={31} minHeight={8} maxHeight={20} litChance={0.3} taper />
    <Skyline from={150} to={340} baseY={SHORE} seed={23} minHeight={8} maxHeight={22} litChance={0.35} taper />
    <Skyline from={520} to={1320} baseY={SHORE} seed={11} minHeight={14} maxHeight={50} taper />
    <Skyline from={1980} to={2260} baseY={SHORE} seed={37} minHeight={8} maxHeight={24} litChance={0.3} taper />
    <Treeline from={LEFT} to={LEFT + SPAN} baseY={SHORE + 1} />
  </>
)

/** Hero backdrop: hills and a small lakeside town at twilight, reflected in still water. */
const LakesideTown: React.FC<{ className?: string }> = ({ className }) => (
  <SceneFrame
    width={W}
    height={H}
    fadeBottom={false}
    // Fully static and on its own GPU layer: it is painted once, then only
    // composited, so nothing else in the hero can make it repaint
    className={cn(
      'mask-b-from-70% mask-b-to-100% mask-no-repeat transform-gpu **:animate-none',
      className,
    )}
  >
    <defs>
      <linearGradient id="lake-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f4a7a8" stopOpacity="0.45" />
        <stop offset="40%" stopColor="#8a5a9e" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#8a5a9e" stopOpacity="0" />
      </linearGradient>
      <clipPath id="lake-clip">
        <rect x={LEFT} y={SHORE} width={SPAN} height={H - SHORE} />
      </clipPath>
    </defs>

    {/* Far hills, tiled across the full width */}
    <g className="fill-scene-far/70">
      {[-2, -1, 0, 1, 2].map((i) => (
        <path key={i} d={FAR_HILLS} transform={`translate(${i * W} 0)`} />
      ))}
    </g>
    {/* Nearer hills */}
    <g className="fill-scene-mid/90">
      <path d={`M-1440 ${SHORE} C -1300 296, -1180 286, -1040 300 C -900 314, -820 306, -720 ${SHORE} Z`} />
      <path d={`M-260 ${SHORE} C -150 296, -60 276, 0 280 C 120 262, 220 270, 330 292 C 430 312, 520 300, 600 ${SHORE} Z`} />
      <path d={`M1240 ${SHORE} C 1300 300, 1360 286, 1440 282 C 1560 276, 1680 300, 1760 ${SHORE} Z`} />
      <path d={`M2300 ${SHORE} C 2420 292, 2560 282, 2700 296 C 2800 306, 2900 312, 3040 ${SHORE} Z`} />
    </g>

    <Shore />

    {/* Lake with a faint mirrored shore and streaks of light */}
    <rect x={LEFT} y={SHORE} width={SPAN} height={H - SHORE} fill="url(#lake-water)" />
    <g clipPath="url(#lake-clip)" opacity="0.28">
      <g transform={`translate(0 ${SHORE * 2}) scale(1 -1)`}>
        <Shore />
      </g>
    </g>
    <rect x={LEFT} y={SHORE} width={SPAN} height="1.5" className="fill-dusk-gold/40" />
    <Ripples x={LEFT} y={SHORE + 8} width={SPAN} height={H - SHORE - 20} count={30} />
  </SceneFrame>
)

export default LakesideTown
