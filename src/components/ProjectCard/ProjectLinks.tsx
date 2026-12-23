import React from 'react'
import { FiLink2 } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'

interface ProjectLinksProps {
  liveUrl?: string | null
  githubUrl?: string | null
}

const linkClasses =
  'flex items-center gap-2 no-underline text-sm text-dusk-gold/90 hover:text-white transition'

/** Live site and GitHub links for a project, when present. */
const ProjectLinks: React.FC<ProjectLinksProps> = ({ liveUrl, githubUrl }) => {
  if (!liveUrl && !githubUrl) return null
  return (
    <div className="flex flex-wrap justify-between gap-2">
      {liveUrl && (
        <a href={liveUrl} className={linkClasses} target="_blank" rel="noopener noreferrer">
          <FiLink2 /> Live Project
        </a>
      )}
      {githubUrl && (
        <a href={githubUrl} className={linkClasses} target="_blank" rel="noopener noreferrer">
          <FaGithub /> GitHub Repository
        </a>
      )}
    </div>
  )
}

export default ProjectLinks
