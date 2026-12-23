import React from 'react'
import { cn } from '@/lib/utils'
import { glassClasses } from '../GlassPanel/GlassPanel'

const variants = {
  /** Glowing gradient pill with a light sweep on hover */
  comet:
    'relative overflow-hidden isolate bg-linear-120 from-[#ff8fa3] via-thread to-[#7a5cff] shadow-[0_0_30px_-4px_rgba(255,77,106,0.7)] hover:shadow-[0_0_45px_-2px_rgba(255,77,106,0.9)] hover:-translate-y-0.5 before:absolute before:inset-0 before:-z-10 before:bg-linear-100 before:from-transparent before:from-20% before:via-white/55 before:to-transparent before:to-80% before:-translate-x-[120%] before:transition-transform before:duration-700 hover:before:translate-x-[120%]',
  /** Frosted glass pill */
  glass: cn(glassClasses, 'hover:bg-white/10'),
}

interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: keyof typeof variants
}

/** A link styled as a rounded pill button. */
const LinkButton: React.FC<LinkButtonProps> = ({ variant = 'comet', className, ...rest }) => (
  <a
    className={cn(
      'inline-block no-underline text-white font-semibold px-7 py-3 rounded-full transition-all duration-300',
      variants[variant],
      className,
    )}
    {...rest}
  />
)

export default LinkButton
