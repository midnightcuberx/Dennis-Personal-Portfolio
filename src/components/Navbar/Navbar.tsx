'use client'

import React from 'react'
import Link from 'next/link'
import { TbHexagonLetterD } from 'react-icons/tb'
import { useHasScrolled } from '@/hooks/useHasScrolled'
import { cn } from '@/lib/utils'
import { glassClasses } from '../GlassPanel/GlassPanel'
import DesktopNav from './DesktopNav'
import MobileNav from './MobileNav'

/** Fixed top bar: transparent over the hero, frosted glass once you scroll. */
const Navbar: React.FC = () => {
  const hasScrolled = useHasScrolled()

  return (
    <nav
      className={cn(
        'fixed inset-x-0 top-0 z-50 px-[5%] py-2 text-white transition-all duration-500',
        hasScrolled ? cn(glassClasses, 'border-x-0 border-t-0') : 'border-b border-transparent',
      )}
    >
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <TbHexagonLetterD size={30} className="drop-shadow-[0_0_8px_rgba(255,180,210,0.8)]" />
          <span className="font-display text-xl font-semibold tracking-wide">Dennis Hu</span>
        </Link>
        <DesktopNav />
        <MobileNav />
      </div>
    </nav>
  )
}

export default Navbar
