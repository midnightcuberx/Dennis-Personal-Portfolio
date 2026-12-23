//'use cache'

import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import Hero from '@/components/Hero/Hero'
import RedThread from '@/components/Sky/RedThread'
import ExperienceSection from '@/components/Sections/ExperienceSection'
import SkillsSection from '@/components/Sections/SkillsSection'
import ProjectsSection from '@/components/Sections/ProjectsSection'
import ContactSection from '@/components/Sections/ContactSection'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      {/* Every chapter after the hero is tied together by the red thread */}
      <div className="relative">
        <RedThread />
        <div className="relative z-10">
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </div>
      </div>
      <Footer />
    </>
  )
}
