import React from 'react'
import SectionHeading from '../SectionHeading/SectionHeading'
import Constellation from '../Skills/Constellation'
import Rooftop from '../Scenes/Rooftop'

/** Chapter II: skills as a constellation, seen from a rooftop below. */
const SkillsSection: React.FC = () => (
  <section id="skills" className="scroll-mt-20 px-6 pt-24 md:pt-32">
    <SectionHeading
      kicker="Chapter II · What I carry"
      title="Written in the stars"
      subtitle="The tools I reach for, joined up the way constellations are, one point of light at a time."
    />
    <Constellation layout="desktop" className="hidden md:block mx-auto max-w-6xl h-[460px]" />
    <Constellation layout="mobile" className="md:hidden mx-auto max-w-sm h-[640px]" />
    <Rooftop className="-mx-6 w-[calc(100%+3rem)] mt-4 min-h-44 max-h-[280px]" />
  </section>
)

export default SkillsSection
