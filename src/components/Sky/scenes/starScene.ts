import type { CanvasScene } from '@/hooks/useAnimatedCanvas'

type Star = { x: number; y: number; r: number; base: number; speed: number; phase: number }

/** Twinkling stars: faint at dusk, brightening as night falls. */
export function createStarScene(): CanvasScene {
  let stars: Star[] = []

  return {
    resize(width, height) {
      const count = Math.round((width * height) / 6000)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.08 ? 1.2 + Math.random() * 0.9 : 0.3 + Math.random() * 0.8,
        base: 0.35 + Math.random() * 0.65,
        speed: 0.5 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2,
      }))
    },
    draw({ ctx, now, progress }) {
      const visibility = 0.25 + 0.75 * Math.min(1, progress / 0.4)
      ctx.fillStyle = '#eef2ff'
      for (const s of stars) {
        const twinkle = 0.6 + 0.4 * Math.sin(now * 0.001 * s.speed + s.phase)
        ctx.globalAlpha = s.base * twinkle * visibility
        if (s.r < 1.1) {
          // Sub-pixel-ish stars: a square is indistinguishable and far cheaper than an arc
          const size = s.r * 1.8
          ctx.fillRect(s.x - size / 2, s.y - size / 2, size, size)
        } else {
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    },
  }
}
