import React from 'react'
import LinkButton from '../LinkButton/LinkButton'
import RiseIn from '../RiseIn/RiseIn'

/** CV download and "see my work" buttons. */
const HeroActions: React.FC = () => (
  <RiseIn delay={1200} className="flex flex-wrap gap-4">
    <LinkButton href="/Dennis Hu CV.pdf" download target="_blank">
      Download My CV
    </LinkButton>
    <LinkButton href="#projects" variant="glass">
      See my work
    </LinkButton>
  </RiseIn>
)

export default HeroActions
