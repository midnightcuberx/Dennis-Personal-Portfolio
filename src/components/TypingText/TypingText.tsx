'use client'

import { useTypewriter } from '@/hooks/useTypeWriter'
import React, { memo } from 'react'
import RiseIn from '../RiseIn/RiseIn'

interface TypingTextProps {
  title: string
  text: string
}

/** Serif greeting with the name typed out in a shimmering twilight gradient. */
const TypingText: React.FC<TypingTextProps> = memo(({ title, text }) => {
  const displayText = useTypewriter(text, 90)
  return (
    <h1 className="font-display font-semibold m-0">
      <RiseIn
        as="span"
        delay={200}
        className="block italic font-normal text-3xl md:text-4xl leading-tight text-dusk-gold/90 mb-2"
      >
        {title}
      </RiseIn>
      <RiseIn
        as="span"
        delay={500}
        className="relative block pb-2 text-6xl sm:text-7xl lg:text-8xl xl:text-9xl leading-[1.05]"
      >
        {/* Glow on its own layer via text-shadow, which is far cheaper than a
            blur filter: neither the shimmer nor each typed letter re-blurs it */}
        <span
          aria-hidden
          className="absolute inset-0 text-transparent select-none [text-shadow:0_0_24px_rgba(255,190,220,0.55)]"
        >
          {displayText}
        </span>
        <span className="relative bg-linear-100 from-dusk-gold via-dusk-rose via-35% to-dusk-sky bg-size-[200%_auto] bg-clip-text text-transparent">
          {displayText}
        </span>
        {/* Shimmer: the same gradient shifted along, cross-faded in with opacity
            (GPU-only) instead of sliding the gradient, which repaints every frame */}
        <span
          aria-hidden
          className="absolute inset-0 select-none bg-linear-100 from-dusk-gold via-dusk-rose via-35% to-dusk-sky bg-size-[200%_auto] bg-position-[100%_center] bg-clip-text text-transparent animate-shimmer motion-reduce:animate-none"
        >
          {displayText}
        </span>
        <span className="relative animate-blink inline-block w-[0.5ch] text-dusk-rose">|</span>
      </RiseIn>
    </h1>
  )
})

TypingText.displayName = 'TypingText'
export default TypingText
