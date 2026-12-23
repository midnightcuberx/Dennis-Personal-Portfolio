import React from 'react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import Reveal from '../Reveal/Reveal'

const socials = [
  { href: 'https://www.linkedin.com/in/dennishu811/', label: 'LinkedIn', Icon: FaLinkedin },
  { href: 'https://github.com/midnightcuberx', label: 'GitHub', Icon: FaGithub },
]

/** Closing scene: a farewell line, social links and credits. */
const Footer: React.FC = () => (
  <footer className="relative px-6 pt-24 pb-10 text-center">
    <Reveal>
      <p className="font-display italic text-3xl md:text-5xl text-dusk-gold/90 m-0 [text-shadow:0_0_24px_rgba(255,220,160,0.45)]">
        Until our paths cross again.
      </p>
      <div className="mx-auto my-8 h-px w-40 bg-linear-to-r from-transparent via-thread to-transparent shadow-[0_0_12px_rgba(255,77,106,0.8)]" />
      <div className="flex justify-center gap-8">
        {socials.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 no-underline text-starlight/80 hover:text-white transition"
          >
            <Icon className="text-2xl" /> {label}
          </a>
        ))}
      </div>
      <p className="mt-10 mb-0 text-xs tracking-[0.2em] uppercase text-starlight/40">
        Made by Dennis Hu · Powered by Payload CMS and Tailwind CSS
      </p>
    </Reveal>
  </footer>
)

export default Footer
