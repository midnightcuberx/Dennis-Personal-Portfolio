import React from 'react'
import SectionHeading from '../SectionHeading/SectionHeading'
import ContactForm from '../ContactForm/ContactForm'
import Reveal from '../Reveal/Reveal'

/** Final chapter: the contact form. */
const ContactSection: React.FC = () => (
  <section id="contact" className="scroll-mt-20 px-6 py-24 md:py-32">
    <div className="max-w-2xl mx-auto">
      <SectionHeading
        kicker="Chapter IV · Say hello"
        title="Let's cross paths"
        subtitle="Have a project, a role or just want to chat? Send a message my way."
      />
      <Reveal delay={150}>
        <ContactForm />
      </Reveal>
    </div>
  </section>
)

export default ContactSection
