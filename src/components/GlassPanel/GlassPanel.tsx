import React from 'react'
import { cn } from '@/lib/utils'

/** Shared frosted-glass surface classes, for components that can't wrap in <GlassPanel>. */
export const glassClasses =
  'bg-linear-to-br from-white/10 to-white/[0.03] border border-white/15 backdrop-blur-md backdrop-saturate-150 shadow-[0_10px_40px_-10px_rgba(3,5,25,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]'

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

/** A frosted-glass card that lets the sky show through. */
const GlassPanel: React.FC<GlassPanelProps> = ({ children, className, ...rest }) => (
  <div className={cn(glassClasses, 'rounded-3xl', className)} {...rest}>
    {children}
  </div>
)

export default GlassPanel
