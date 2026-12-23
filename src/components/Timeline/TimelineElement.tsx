import React from 'react'
import { WorkExperience } from '@/payload-types'
import { formatDate } from '@/utils/date'
import Reveal from '../Reveal/Reveal'
import GlassPanel from '../GlassPanel/GlassPanel'

type TimelineElementProps = WorkExperience & { index: number }

/** One role: a glowing knot on the line and a glass card that slides in. */
const TimelineElement: React.FC<TimelineElementProps> = ({
  index,
  startDate,
  endDate,
  title,
  description,
  company,
}) => (
  <li className="relative mb-10 ms-8">
    <span className="absolute -start-[2.4rem] top-7 size-3 rounded-full bg-thread shadow-[0_0_0_4px_rgba(255,77,106,0.18),0_0_16px_rgba(255,77,106,0.9)]" />
    <Reveal delay={index * 120}>
      <GlassPanel className="p-6 md:p-8 transition-transform duration-500 hover:translate-x-2">
        <time className="block text-xs tracking-[0.25em] uppercase text-dusk-gold/80">
          {formatDate(startDate)} — {endDate ? formatDate(endDate) : 'Present'}
        </time>
        <h3 className="font-display text-2xl md:text-3xl font-semibold mt-2 mb-0 text-white">
          {title}
          <span className="block text-lg md:text-xl font-normal italic text-dusk-rose">
            {company}
          </span>
        </h3>
        <p className="mt-4 mb-0 text-starlight/80 text-base leading-relaxed">{description}</p>
      </GlassPanel>
    </Reveal>
  </li>
)

export default TimelineElement
