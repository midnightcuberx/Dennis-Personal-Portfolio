import React from 'react'
import SceneFrame, { SCENE_BLEED } from './SceneFrame'
import BlossomTree from './parts/BlossomTree'
import OverheadWires from './parts/OverheadWires'

const W = 1440
const H = 340
const PLATFORM = 262
/** Full drawn extent, including scenery outside the viewBox for very wide screens */
const LEFT = -SCENE_BLEED
const SPAN = W + SCENE_BLEED * 2

/** Small country station canopy with a bench and a blank hanging sign. */
const StationCanopy: React.FC = () => (
  <g className="fill-scene-near">
    <polygon points={`40,118 640,118 660,136 20,136`} />
    {[70, 250, 430, 610].map((px) => (
      <rect key={px} x={px} y={136} width={6} height={PLATFORM - 136} />
    ))}
    {/* Hanging sign, left blank */}
    <rect x={318} y={136} width={1.5} height={18} />
    <rect x={358} y={136} width={1.5} height={18} />
    <rect x={296} y={154} width={86} height={24} rx={2} />
    <rect x={306} y={164} width={66} height={3} rx={1.5} className="fill-starlight/30" />
    {/* Bench */}
    <rect x={150} y={232} width={70} height={5} />
    <rect x={150} y={218} width={70} height={4} />
    <rect x={154} y={237} width={4} height={25} />
    <rect x={212} y={237} width={4} height={25} />
  </g>
)

/** Lamp post with a warm, softly pulsing glow. */
const Lamp: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <circle
      cx={x}
      cy={150}
      r={34}
      fill="url(#lamp-glow)"
      className="animate-flicker motion-reduce:animate-none"
      style={{ animationDuration: '9s' }}
    />
    <rect x={x - 2} y={150} width={4} height={PLATFORM - 150} className="fill-scene-near" />
    <rect x={x - 9} y={144} width={18} height={8} rx={2} className="fill-scene-near" />
    <circle cx={x} cy={154} r={3.5} className="fill-window" />
  </g>
)

/** Platform edge with a warning stripe, then rails and sleepers below. */
const PlatformAndRails: React.FC = () => (
  <g>
    <rect x={LEFT} y={PLATFORM} width={SPAN} height={22} className="fill-scene-near" />
    <rect x={LEFT} y={PLATFORM + 2} width={SPAN} height={2} className="fill-window/35" />
    <g className="fill-scene-mid">
      {Array.from({ length: Math.ceil(SPAN / 31) }, (_, i) => (
        <rect key={i} x={LEFT + i * 31} y={300} width={16} height={6} rx={1} />
      ))}
    </g>
    <rect x={LEFT} y={296} width={SPAN} height={2.5} className="fill-starlight/30" />
    <rect x={LEFT} y={310} width={SPAN} height={2.5} className="fill-starlight/30" />
  </g>
)

/** Experience backdrop: a quiet station platform at dusk beneath a blossom tree. */
const TrainPlatform: React.FC<{ className?: string }> = ({ className }) => (
  <SceneFrame width={W} height={H} className={className}>
    <defs>
      <radialGradient id="lamp-glow">
        <stop offset="0%" stopColor="#ffd9a0" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#ffd9a0" stopOpacity="0" />
      </radialGradient>
    </defs>
    <OverheadWires
      poles={[-1040, -380, 640, 1300, 1960, 2620]}
      groundY={PLATFORM}
      topY={70}
      from={LEFT}
      to={LEFT + SPAN}
    />
    <StationCanopy />
    <Lamp x={1160} />
    <Lamp x={-160} />
    <Lamp x={2240} />
    {/* Kept near the centre so it survives side-cropping on phones */}
    <BlossomTree x={900} y={PLATFORM} scale={0.95} seed={5} />
    {/* Only seen on very wide screens */}
    <BlossomTree x={-640} y={PLATFORM} scale={0.8} seed={9} />
    <BlossomTree x={2480} y={PLATFORM} scale={0.85} seed={13} />
    <PlatformAndRails />
  </SceneFrame>
)

export default TrainPlatform
