import React from 'react'
import Reveal from '../Reveal/Reveal'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  /** Small caps line above the title, e.g. "Chapter II · Skills" */
  kicker: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
}

/** Kicker, glowing serif title and optional subtitle, revealed on scroll. */
const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  align = 'center',
}) => (
  <Reveal className={cn('mb-12', align === 'center' && 'text-center')}>
    <p className="m-0 uppercase text-xs sm:text-sm tracking-[0.35em] text-dusk-rose/80">{kicker}</p>
    <h2 className="font-display text-5xl md:text-7xl font-semibold mt-4 mb-0 leading-tight [text-shadow:0_0_18px_rgba(255,214,230,0.45),0_0_50px_rgba(160,140,255,0.35)]">
      {title}
    </h2>
    {subtitle && (
      <p className={cn('text-starlight/70 max-w-xl mt-4', align === 'center' && 'mx-auto')}>
        {subtitle}
      </p>
    )}
  </Reveal>
)

export default SectionHeading
