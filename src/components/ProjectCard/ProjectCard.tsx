import React from 'react'
import Link from 'next/link'
import { Project } from '@/payload-types'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import ProjectLinks from './ProjectLinks'
import ProjectTags from './ProjectTags'
import { glassClasses } from '../GlassPanel/GlassPanel'
import { cn } from '@/lib/utils'

/** Glass project card with image, links, tags and a link to the detail page. */
const ProjectCard: React.FC<Project> = ({ id, projectName, tags, image, liveUrl, githubUrl }) => (
  <Card
    className={cn(
      'bg-transparent',
      glassClasses,
      'group flex flex-col w-full gap-0 overflow-hidden rounded-3xl p-0 m-3 text-starlight transition-all duration-500 hover:-translate-y-2 hover:border-dusk-rose/50 hover:shadow-[0_20px_60px_-15px_rgba(255,120,160,0.45)]',
    )}
  >
    {image && (
      <div className="overflow-hidden">
        <img
          className="w-full transition-transform duration-700 group-hover:scale-105"
          src={`/${image}`}
          alt={projectName}
          width={500}
          height={300}
        />
      </div>
    )}
    <CardHeader className="pt-6">
      <CardTitle className="font-display text-3xl font-semibold text-white">{projectName}</CardTitle>
    </CardHeader>
    <CardContent className="pb-6 flex flex-col gap-4 mt-auto">
      <ProjectLinks liveUrl={liveUrl} githubUrl={githubUrl} />
      <ProjectTags tags={tags} />
      <Link
        href={`/projects/${id}`}
        className="mt-2 block text-center no-underline rounded-full py-2 border border-white/20 bg-white/5 text-white transition hover:bg-white/15 hover:border-dusk-rose/60"
      >
        View Project
      </Link>
    </CardContent>
  </Card>
)

export default ProjectCard
