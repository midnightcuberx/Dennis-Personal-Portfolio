import React from 'react'
import { cn } from '@/lib/utils'

/**
 * Shared frosted-glass surface classes, for components that can't wrap in <GlassPanel>.
 * The sky behind is animated, so the backdrop blur is recomputed every frame:
 * a small radius plus a deeper tint keeps the glass look at a fraction of the cost.
 */
export const glassClasses =
  'bg-linear-to-br from-white/12 to-dusk-ink/30 border border-white/15 backdrop-blur-sm shadow-[0_10px_40px_-10px_rgba(3,5,25,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]'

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
