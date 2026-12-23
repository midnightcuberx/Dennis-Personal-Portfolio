import React from 'react'
import ContentService from '@/data-layer/ContentService'
import TypingText from '../TypingText/TypingText'
import RiseIn from '../RiseIn/RiseIn'
import HeroClouds from './HeroClouds'
import HeroActions from './HeroActions'
import ScrollCue from './ScrollCue'
import LakesideTown from '../Scenes/LakesideTown'

/** Opening scene: greeting, about text and calls to action over a lakeside town at dusk. */
const Hero = async () => {
  const { About } = await ContentService.getHomeData()

  return (
    <section className="relative min-h-screen flex items-center overflow-x-clip px-6">
      <HeroClouds />
      <LakesideTown className="absolute inset-x-0 bottom-0 w-full min-h-56 max-h-[420px]" />
      <div className="relative z-10 max-w-4xl mx-auto w-full pt-28 pb-24">
        <RiseIn
          as="p"
          className="m-0 uppercase text-xs sm:text-sm tracking-[0.35em] text-dusk-rose/80"
        >
          Prologue
        </RiseIn>
        <div className="mt-6">
          <TypingText title={"Hi, I'm"} text="Dennis Hu" />
        </div>
        <RiseIn
          as="p"
          delay={900}
          className="text-base sm:text-lg leading-relaxed text-starlight/85 max-w-2xl mt-8 mb-10"
        >
          {About}
        </RiseIn>
        <HeroActions />
      </div>
      <ScrollCue href="#experience" />
    </section>
  )
}

export default Hero
