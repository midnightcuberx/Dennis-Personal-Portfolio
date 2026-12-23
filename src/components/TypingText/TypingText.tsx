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
        className="block pb-2 text-6xl sm:text-7xl lg:text-8xl xl:text-9xl leading-[1.05] bg-linear-100 from-dusk-gold via-dusk-rose via-35% to-dusk-sky bg-size-[200%_auto] bg-clip-text text-transparent animate-shimmer drop-shadow-[0_0_24px_rgba(255,190,220,0.45)]"
      >
        {displayText}
        <span className="animate-blink inline-block w-[0.5ch] text-dusk-rose">|</span>
      </RiseIn>
    </h1>
  )
})

TypingText.displayName = 'TypingText'
export default TypingText
