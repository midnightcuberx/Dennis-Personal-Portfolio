'use client'

import React from 'react'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: React.ReactNode
  className?: string
  /** ms before the transition starts once in view */
  delay?: number
  /**
   * Fade/blur the wrapper itself up into place. Set false to only flag
   * `data-visible` so children can animate with `group-data-[visible=true]/reveal:`.
   */
  fade?: boolean
}

/** Animates its children in the first time they scroll into view. */
const Reveal: React.FC<RevealProps> = ({ children, className, delay = 0, fade = true }) => {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      data-visible={inView}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        'group/reveal',
        fade &&
          // Only opacity and transform transition (GPU-friendly); a blur here
          // repainted the whole section on every frame of the reveal
          'opacity-0 translate-y-10 transition-[opacity,translate] duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[visible=true]:opacity-100 data-[visible=true]:translate-y-0 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0',
        className,
      )}
    >
      {children}
    </div>
  )
}

export default Reveal
