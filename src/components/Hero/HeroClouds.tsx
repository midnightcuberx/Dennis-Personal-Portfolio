import React from 'react'

/**
 * Each cloud is a radial gradient that fades to transparent at its edge, so it
 * looks soft without a blur filter (a 64px blur on elements this large was one
 * of the most expensive things on the page). [--c] is the cloud's colour.
 */
const clouds = [
  'left-[-14%] bottom-[0%] w-[64vw] h-[22vw] [--c:rgba(255,196,170,0.55)] [--dur:70s]',
  'left-[40%] bottom-[-4%] w-[74vw] h-[24vw] [--c:rgba(255,170,190,0.5)] [--dur:85s]',
  'left-[10%] bottom-[-10%] w-[84vw] h-[23vw] [--c:rgba(255,220,190,0.6)] [--dur:60s]',
  'left-[-8%] bottom-[26%] w-[38vw] h-[11vw] [--c:rgba(255,190,210,0.3)] [--dur:95s]',
  'left-[66%] bottom-[34%] w-[36vw] h-[10vw] [--c:rgba(210,190,255,0.3)] [--dur:80s]',
]

/** Soft, slowly drifting sunset clouds along the bottom of the hero. */
const HeroClouds: React.FC = () => (
  // Masked so the clouds dissolve into the sky well before the hero's bottom edge
  <div
    aria-hidden
    className="absolute inset-0 overflow-hidden pointer-events-none mask-no-repeat mask-b-from-55% mask-b-to-95%"
  >
    {clouds.map((cloud) => (
      <div
        key={cloud}
        // Only transform animates (GPU), on a pre-drawn gradient bitmap
        className={`absolute bg-[radial-gradient(closest-side,var(--c),transparent)] will-change-transform animate-drift motion-reduce:animate-none ${cloud}`}
      />
    ))}
  </div>
)

export default HeroClouds
