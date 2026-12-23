import React from 'react'
import Handlers from '@/handlers/Handlers'
import SectionHeading from '../SectionHeading/SectionHeading'
import Timeline from '../Timeline/Timeline'

/** Chapter I: work history, fetched here so the page doesn't pass it down. */
const ExperienceSection = async () => {
  const workExperience = await Handlers.getWorkExperience()

  return (
    <section id="experience" className="scroll-mt-20 px-6 py-24 md:py-32">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          kicker="Chapter I · Where I've been"
          title="The journey so far"
          align="left"
        />
        <Timeline timelineElements={workExperience} />
      </div>
    </section>
  )
}

export default ExperienceSection
