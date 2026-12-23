import React from 'react'
import { STAR_STAGGER, type Skill, type StarPoint } from './skills'

interface SkillStarProps {
  skill: Skill
  point: StarPoint
  index: number
}

/** A pulsing star holding a skill's icon, which pops in when the parent Reveal is visible. */
const SkillStar: React.FC<SkillStarProps> = ({ skill: { name, Icon }, point: [x, y], index }) => (
  <div
    className="absolute -translate-x-1/2 -translate-y-1/2"
    style={{ left: `${x}%`, top: `${y}%` }}
  >
    <div
      style={{ transitionDelay: `${index * STAR_STAGGER}ms` }}
      className="group flex flex-col items-center opacity-0 scale-40 transition-all duration-700 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-data-[visible=true]/reveal:opacity-100 group-data-[visible=true]/reveal:scale-100 motion-reduce:opacity-100 motion-reduce:scale-100"
    >
      <div
        style={{ animationDelay: `${index * 0.5}s` }}
        className="flex items-center justify-center size-16 md:size-24 rounded-full border border-white/25 bg-[radial-gradient(circle,rgba(255,255,255,0.18),rgba(255,255,255,0.03)_70%)] backdrop-blur-sm animate-pulse-star motion-reduce:animate-none transition-transform duration-500 group-hover:scale-115"
      >
        <Icon className="text-3xl md:text-5xl text-white drop-shadow-[0_0_10px_rgba(255,230,200,0.8)]" />
      </div>
      <span className="mt-2 text-xs md:text-sm tracking-[0.2em] uppercase text-starlight/80 whitespace-nowrap">
        {name}
      </span>
    </div>
  </div>
)

export default SkillStar
