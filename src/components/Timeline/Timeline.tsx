import React from 'react'
import TimelineElement from './TimelineElement'
import { WorkExperience } from '@/payload-types'

interface TimelineProps {
  timelineElements: WorkExperience[]
}

/** Vertical timeline: a soft red line with one entry per role. */
const Timeline: React.FC<TimelineProps> = ({ timelineElements }) => (
  <ol className="relative list-none m-0 p-0 ms-3 border-s border-thread/40">
    {timelineElements.map((element, index) => (
      <TimelineElement key={element.id ?? index} index={index} {...element} />
    ))}
  </ol>
)

export default Timeline
