'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { useOnScreenAttribute } from '@/hooks/useOnScreenAttribute'

type PauseOffscreenProps = React.HTMLAttributes<HTMLDivElement>

/**
 * A div that pauses every CSS animation inside it while it is offscreen,
 * so scenes you have scrolled past stop repainting.
 */
const PauseOffscreen: React.FC<PauseOffscreenProps> = ({ className, ...props }) => {
  const ref = useOnScreenAttribute<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={cn('data-[onscreen=false]:**:[animation-play-state:paused]', className)}
      {...props}
    />
  )
}

export default PauseOffscreen
