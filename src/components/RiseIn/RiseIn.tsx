import React from 'react'
import { cn } from '@/lib/utils'

interface RiseInProps {
  children: React.ReactNode
  /** ms to wait before rising in */
  delay?: number
  className?: string
  as?: 'div' | 'p' | 'span'
}

/** Fades and blurs its children up into place on page load. */
const RiseIn: React.FC<RiseInProps> = ({ children, delay = 0, className, as: Tag = 'div' }) => (
  <Tag
    className={cn('animate-rise-in motion-reduce:animate-none', className)}
    style={{ animationDelay: `${delay}ms` }}
  >
    {children}
  </Tag>
)

export default RiseIn
