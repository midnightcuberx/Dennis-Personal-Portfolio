'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Twirl as Hamburger } from 'hamburger-react'
import { navLinks } from './navLinks'
import { cn } from '@/lib/utils'

/** Hamburger toggle with a twilight dropdown menu. */
const MobileNav: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="md:hidden">
      <Hamburger toggled={isOpen} toggle={setIsOpen} size={26} label="Toggle menu" />
      {/* Solid panel: a backdrop blur nested inside the navbar's own blur doesn't render */}
      <div
        className={cn(
          // Twilight gradient with a thin red-thread line along the top edge
          'fixed inset-x-0 top-16 overflow-hidden border-b border-dusk-lilac/25 bg-linear-160 from-[#1f2266] via-[#35287a] to-[#5b3f8f] shadow-[0_20px_50px_-10px_rgba(10,8,40,0.8),0_0_30px_-10px_rgba(240,163,184,0.35)] transition-all duration-300 ease-in-out',
          'before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-linear-to-r before:from-transparent before:via-thread before:to-transparent before:shadow-[0_0_8px_var(--color-thread)]',
          isOpen
            ? 'visible max-h-96 opacity-100 py-2'
            : 'invisible max-h-0 opacity-0 py-0 border-transparent',
        )}
      >
        {navLinks.map(({ href, text }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 no-underline text-starlight uppercase text-sm tracking-[0.2em] border-l-2 border-transparent transition-colors hover:border-thread hover:bg-dusk-rose/10 hover:text-dusk-rose"
          >
            {text}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default MobileNav
