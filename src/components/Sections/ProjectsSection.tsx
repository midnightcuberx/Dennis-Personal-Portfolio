import React from 'react'
import Handlers from '@/handlers/Handlers'
import SectionHeading from '../SectionHeading/SectionHeading'
import ProjectCarousel from '../ProjectCarousel/ProjectCarousel'
import Reveal from '../Reveal/Reveal'

/** Chapter III: project carousel, fetching its own projects. */
const ProjectsSection = async () => {
  const projects = await Handlers.getProjects()

  return (
    <section id="projects" className="scroll-mt-20 px-6 py-24 md:py-32">
      <div className="w-full md:w-[85%] max-w-7xl mx-auto">
        <SectionHeading kicker="Chapter III · Things I've made" title="Projects" />
        <Reveal delay={150}>
          <ProjectCarousel projects={projects} />
        </Reveal>
      </div>
    </section>
  )
}

export default ProjectsSection
