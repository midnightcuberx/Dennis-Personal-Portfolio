import React from 'react'
import Handlers from '@/handlers/Handlers'
import SectionHeading from '../SectionHeading/SectionHeading'
import Timeline from '../Timeline/Timeline'
import TrainPlatform from '../Scenes/TrainPlatform'

/** Chapter I: work history, opening on a dusk train platform. Fetches its own data. */
const ExperienceSection = async () => {
  const workExperience = await Handlers.getWorkExperience()

  return (
    <section id="experience" className="scroll-mt-20 px-6 pt-8 pb-24 md:pb-32">
      <TrainPlatform className="-mx-6 w-[calc(100%+3rem)] min-h-56 max-h-[340px] mb-12" />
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
