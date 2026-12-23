import type { CanvasScene } from '@/hooks/useAnimatedCanvas'

type Star = { x: number; y: number; r: number; base: number; speed: number; phase: number }

/** Share of stars that twinkle individually; the rest are pre-drawn once. */
const TWINKLE_SHARE = 0.12

/**
 * Twinkling stars: faint at dusk, brightening as night falls.
 *
 * Most stars are drawn once onto an offscreen layer that is copied each frame
 * (one drawImage instead of hundreds of shapes); only a few twinkle live.
 */
export function createStarScene(): CanvasScene {
  let twinklers: Star[] = []
  let layer: HTMLCanvasElement | null = null

  const makeStar = (width: number, height: number): Star => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() < 0.08 ? 1.2 + Math.random() * 0.9 : 0.3 + Math.random() * 0.8,
    base: 0.35 + Math.random() * 0.65,
    speed: 0.5 + Math.random() * 2,
    phase: Math.random() * Math.PI * 2,
  })

  const drawStar = (ctx: CanvasRenderingContext2D, s: Star) => {
    if (s.r < 1.1) {
      // Tiny stars: a square is indistinguishable and far cheaper than an arc
      const size = s.r * 1.8
      ctx.fillRect(s.x - size / 2, s.y - size / 2, size, size)
    } else {
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  return {
    resize(width, height) {
      const count = Math.round((width * height) / 6000)
      const stars = Array.from({ length: count }, () => makeStar(width, height))
      twinklers = stars.filter(() => Math.random() < TWINKLE_SHARE)
      const live = new Set(twinklers)

      // Pre-draw the steady stars at the same pixel density as the main canvas
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      layer = document.createElement('canvas')
      layer.width = width * dpr
      layer.height = height * dpr
      const lctx = layer.getContext('2d')
      if (!lctx) return
      lctx.scale(dpr, dpr)
      lctx.fillStyle = '#eef2ff'
      for (const s of stars) {
        if (live.has(s)) continue
        lctx.globalAlpha = s.base * 0.8
        drawStar(lctx, s)
      }
    },
    draw({ ctx, width, height, now, progress }) {
      const visibility = 0.25 + 0.75 * Math.min(1, progress / 0.4)
      if (layer) {
        ctx.globalAlpha = visibility
        ctx.drawImage(layer, 0, 0, width, height)
      }
      ctx.fillStyle = '#eef2ff'
      for (const s of twinklers) {
        const twinkle = 0.6 + 0.4 * Math.sin(now * 0.001 * s.speed + s.phase)
        ctx.globalAlpha = s.base * twinkle * visibility
        drawStar(ctx, s)
      }
      ctx.globalAlpha = 1
    },
  }
}
