import React from 'react'

/** "Scroll" label with a pulsing line, linking to the next section. */
const ScrollCue: React.FC<{ href: string }> = ({ href }) => (
  <a
    href={href}
    aria-label="Scroll down"
    className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-white/80 no-underline"
  >
    <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
    <span className="block w-px h-10 bg-linear-to-b from-white to-transparent animate-scroll-cue motion-reduce:animate-none" />
  </a>
)

export default ScrollCue
