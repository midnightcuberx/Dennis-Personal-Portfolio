import React from 'react'
import SectionHeading from '../SectionHeading/SectionHeading'
import Constellation from '../Skills/Constellation'

/** Chapter II: skills as a constellation (wide on desktop, tall on mobile). */
const SkillsSection: React.FC = () => (
  <section id="skills" className="scroll-mt-20 px-6 py-24 md:py-32">
    <SectionHeading
      kicker="Chapter II · What I carry"
      title="Written in the stars"
      subtitle="The tools I reach for, joined up the way constellations are, one point of light at a time."
    />
    <Constellation layout="desktop" className="hidden md:block mx-auto max-w-6xl h-[460px]" />
    <Constellation layout="mobile" className="md:hidden mx-auto max-w-sm h-[640px]" />
  </section>
)

export default SkillsSection
