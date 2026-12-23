'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Twirl as Hamburger } from 'hamburger-react'
import { navLinks } from './navLinks'
import { cn } from '@/lib/utils'
import { glassClasses } from '../GlassPanel/GlassPanel'

/** Hamburger toggle with a dropdown glass menu. */
const MobileNav: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="md:hidden">
      <Hamburger toggled={isOpen} toggle={setIsOpen} size={26} label="Toggle menu" />
      <div
        className={cn(
          glassClasses,
          'fixed left-4 right-4 top-16 rounded-2xl overflow-hidden transition-all duration-300 ease-in-out',
          isOpen ? 'max-h-96 opacity-100 py-2' : 'max-h-0 opacity-0 py-0 border-transparent',
        )}
      >
        {navLinks.map(({ href, text }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 no-underline text-white uppercase text-sm tracking-[0.2em] hover:bg-white/10"
          >
            {text}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default MobileNav
