import React from 'react'
import { cn } from '@/lib/utils'
import PauseOffscreen from './PauseOffscreen'

/** How far (in viewBox units) scenery should extend past each side of the drawing. */
export const SCENE_BLEED = 1600

interface SceneFrameProps {
  /** SVG viewBox width/height the scene is drawn in */
  width: number
  height: number
  className?: string
  /** Fade the bottom edge into the sky so the scene never ends in a hard line */
  fadeBottom?: boolean
  children: React.ReactNode
}

/**
 * Full-bleed decorative SVG that is always scaled to the frame's height.
 *
 * The frame's height follows its width (the viewBox aspect ratio), clamped by
 * the min/max-height classes passed in. Narrow screens hit the min-height and
 * crop the sides; very wide screens hit the max-height and reveal scenery drawn
 * outside the viewBox (up to SCENE_BLEED on each side) instead of scaling up.
 */
const SceneFrame: React.FC<SceneFrameProps> = ({
  width,
  height,
  className,
  fadeBottom = true,
  children,
}) => (
  <PauseOffscreen
    aria-hidden
    style={{ aspectRatio: `${width} / ${height}` }}
    className={cn(
      'relative overflow-hidden pointer-events-none select-none',
      fadeBottom && 'mask-b-from-75% mask-b-to-100% mask-no-repeat',
      className,
    )}
  >
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 overflow-visible"
    >
      {children}
    </svg>
  </PauseOffscreen>
)

export default SceneFrame
