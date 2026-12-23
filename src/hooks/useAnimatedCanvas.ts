import { useEffect, useRef } from 'react'
import { getScrollProgress } from '@/utils/scroll'

export interface Frame {
  ctx: CanvasRenderingContext2D
  width: number
  height: number
  /** Seconds since the previous frame (capped). */
  dt: number
  /** High-resolution timestamp in ms. */
  now: number
  /** Page scroll progress, 0–1. */
  progress: number
}

/** A self-contained canvas animation. Created once per canvas. */
export interface CanvasScene {
  resize?(width: number, height: number): void
  draw(frame: Frame): void
}

/**
 * Runs a full-viewport canvas scene: handles device pixel ratio, resizing,
 * the animation loop and reduced-motion (draws a single still frame).
 */
export function useAnimatedCanvas(createScene: () => CanvasScene) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const scene = createScene()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let raf = 0
    let last = performance.now()

    const resize = () => {
      // Stars and petals are soft shapes: 1.5x looks identical to 2x at ~half the pixels
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      scene.resize?.(width, height)
    }

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, width, height)
      scene.draw({ ctx, width, height, dt, now, progress: getScrollProgress() })
      if (!reduceMotion) raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [createScene])

  return canvasRef
}
