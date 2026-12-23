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
        style={{ '--pulse-delay': `${index * 0.5}s` } as React.CSSProperties}
        className={[
          'relative flex items-center justify-center size-16 md:size-24 rounded-full border border-white/25',
          'bg-[radial-gradient(circle,rgba(255,255,255,0.2),rgba(20,20,70,0.35)_70%)]',
          'shadow-[0_0_12px_2px_rgba(255,236,200,0.55),0_0_40px_6px_rgba(160,150,255,0.25)]',
          'transition-transform duration-500 group-hover:scale-115',
          // Brighter glow that breathes in and out on top of the steady one
          'after:absolute after:inset-0 after:rounded-full after:shadow-[0_0_20px_6px_rgba(255,236,200,0.6),0_0_70px_14px_rgba(160,150,255,0.3)]',
          'after:opacity-0 after:animate-pulse-star after:[animation-delay:var(--pulse-delay)] motion-reduce:after:animate-none',
        ].join(' ')}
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
