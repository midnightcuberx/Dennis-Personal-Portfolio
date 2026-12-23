import React from 'react'

const clouds = [
  'left-[-10%] bottom-[4%] w-[55vw] h-[14vw] bg-[#ffc4aa]/55 [--dur:70s]',
  'left-[45%] bottom-0 w-[65vw] h-[16vw] bg-[#ffaabe]/50 [--dur:85s]',
  'left-[15%] bottom-[-6%] w-[75vw] h-[15vw] bg-[#ffdcbe]/60 [--dur:60s]',
  'left-[-5%] bottom-[30%] w-[30vw] h-[6vw] bg-[#ffbed2]/30 [--dur:95s]',
  'left-[70%] bottom-[38%] w-[28vw] h-[5vw] bg-[#d2beff]/30 [--dur:80s]',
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
        // will-change keeps each blurred cloud on its own GPU layer, so drifting
        // moves the already-blurred bitmap instead of re-blurring every frame
        className={`absolute rounded-full blur-3xl will-change-transform animate-drift motion-reduce:animate-none ${cloud}`}
      />
    ))}
  </div>
)

export default HeroClouds
