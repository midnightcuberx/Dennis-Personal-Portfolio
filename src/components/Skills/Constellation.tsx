import React from 'react'
import Reveal from '../Reveal/Reveal'
import ConstellationLines from './ConstellationLines'
import SkillStar from './SkillStar'
import { skills } from './skills'

interface ConstellationProps {
  layout: 'desktop' | 'mobile'
  className?: string
}

/** Skills arranged as a constellation that lights up star by star on scroll. */
const Constellation: React.FC<ConstellationProps> = ({ layout, className }) => {
  const points = skills.map((skill) => skill[layout])
  return (
    <Reveal fade={false} className={`relative ${className ?? ''}`}>
      <ConstellationLines points={points} />
      {skills.map((skill, i) => (
        <SkillStar key={skill.name} skill={skill} point={points[i]} index={i} />
      ))}
    </Reveal>
  )
}

export default Constellation
