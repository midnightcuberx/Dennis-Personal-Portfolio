'use client'

import React from 'react'
import { useAnimatedCanvas, type CanvasScene } from '@/hooks/useAnimatedCanvas'

interface SkyCanvasProps {
  /** Must be a stable reference (define scenes at module level). */
  createScene: () => CanvasScene
}

/** One full-viewport canvas layer running a single scene. */
const SkyCanvas: React.FC<SkyCanvasProps> = ({ createScene }) => {
  const canvasRef = useAnimatedCanvas(createScene)
  return <canvas ref={canvasRef} className="absolute inset-0 size-full" />
}

export default SkyCanvas
