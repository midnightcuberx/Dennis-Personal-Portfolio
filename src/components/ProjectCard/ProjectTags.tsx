import React from 'react'
import { Project } from '@/payload-types'
import { Badge } from '../ui/badge'

/** A project's tech tags as soft glowing pills. */
const ProjectTags: React.FC<{ tags: Project['tags'] }> = ({ tags }) => (
  <div className="flex flex-wrap gap-2">
    {tags.map(({ tag }) => (
      <Badge
        key={tag}
        variant="outline"
        className="rounded-full border-dusk-lilac/40 bg-dusk-lilac/10 text-dusk-lilac"
      >
        {tag}
      </Badge>
    ))}
  </div>
)

export default ProjectTags
