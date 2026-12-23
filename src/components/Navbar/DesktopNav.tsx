import React from 'react'
import Link from 'next/link'
import { navLinks } from './navLinks'

/** Inline nav links with a glowing red underline on hover. */
const DesktopNav: React.FC = () => (
  <div className="hidden md:flex gap-10">
    {navLinks.map(({ href, text }) => (
      <Link
        key={href}
        href={href}
        className="group relative py-2 no-underline text-white uppercase text-sm tracking-[0.2em]"
      >
        {text}
        <span className="absolute left-0 bottom-0 h-px w-full bg-thread shadow-[0_0_8px_var(--color-thread)] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
      </Link>
    ))}
  </div>
)

export default DesktopNav
