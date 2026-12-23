import React from 'react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import Reveal from '../Reveal/Reveal'

const socials = [
  { href: 'https://www.linkedin.com/in/dennishu811/', label: 'LinkedIn', Icon: FaLinkedin },
  { href: 'https://github.com/midnightcuberx', label: 'GitHub', Icon: FaGithub },
]

/** Closing scene: a glowing divider, social links and credits. */
const Footer: React.FC = () => (
  <footer className="relative px-6 pt-16 pb-10 text-center">
    <Reveal>
      <div className="mx-auto mb-8 h-px w-40 bg-linear-to-r from-transparent via-thread to-transparent shadow-[0_0_12px_rgba(255,77,106,0.8)]" />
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
