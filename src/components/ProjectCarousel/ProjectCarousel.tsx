'use client'

import * as React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel'
import { Project } from '@/payload-types'
import ProjectCard from '../ProjectCard/ProjectCard'

interface CarouselProps {
  projects: Project[]
}

const arrowClasses =
  'hidden md:flex size-11 border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white'

/** Looping carousel of project cards with a slide counter on mobile. */
const ProjectCarousel: React.FC<CarouselProps> = ({ projects }) => {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(projects.length > 0 ? 1 : 0)

  React.useEffect(() => {
    if (!api) return
    const onSelect = () => setCurrent(api.selectedScrollSnap() + 1)
    api.on('select', onSelect)
    return () => {
      api.off('select', onSelect)
    }
  }, [api])

  return (
    <div>
      <Carousel opts={{ align: 'start', loop: true }} setApi={setApi}>
        <CarouselContent className="p-2 items-stretch justify-start">
          {projects.map((project) => (
            <CarouselItem key={project.id} className="flex xl:basis-1/2 2xl:basis-1/3">
              <ProjectCard {...project} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className={arrowClasses} />
        <CarouselNext className={arrowClasses} />
      </Carousel>
      <div className="md:hidden text-starlight/60 py-2 text-center text-sm">
        Slide {current} of {projects.length}
      </div>
    </div>
  )
}

export default ProjectCarousel
