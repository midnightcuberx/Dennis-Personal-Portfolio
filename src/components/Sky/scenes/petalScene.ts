import type { CanvasScene } from '@/hooks/useAnimatedCanvas'

type Petal = {
  x: number
  y: number
  size: number
  vy: number
  sway: number
  swaySpeed: number
  phase: number
  rot: number
  vr: number
  hue: number
}

/** Blossom petals drifting and tumbling down the screen. */
export function createPetalScene(): CanvasScene {
  let petals: Petal[] = []
  let w = 0

  const spawn = (height: number, anywhere: boolean): Petal => ({
    x: Math.random() * w,
    y: anywhere ? Math.random() * height : -20 - Math.random() * 80,
    size: 4 + Math.random() * 6,
    vy: 18 + Math.random() * 28,
    sway: 20 + Math.random() * 40,
    swaySpeed: 0.4 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 1.6,
    hue: 340 + Math.random() * 15,
  })

  return {
    resize(width, height) {
      w = width
      const count = width < 640 ? 14 : 26
      petals = Array.from({ length: count }, () => spawn(height, true))
    },
    draw({ ctx, height, dt }) {
      ctx.globalAlpha = 0.75
      for (const p of petals) {
        p.y += p.vy * dt
        p.phase += p.swaySpeed * dt
        p.rot += p.vr * dt
        if (p.y > height + 20) Object.assign(p, spawn(height, false))
        drawPetal(ctx, p)
      }
      ctx.globalAlpha = 1
    },
  }
}

function drawPetal(ctx: CanvasRenderingContext2D, p: Petal) {
  const s = p.size
  ctx.save()
  ctx.translate(p.x + Math.sin(p.phase) * p.sway, p.y)
  ctx.rotate(p.rot)
  // Squash to fake the petal flipping over as it falls
  ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(p.phase * 1.7)))
  ctx.fillStyle = `hsl(${p.hue}, 85%, 85%)`
  ctx.beginPath()
  ctx.moveTo(0, -s)
  ctx.bezierCurveTo(s, -s * 0.6, s * 0.7, s * 0.7, 0, s)
  ctx.bezierCurveTo(-s * 0.7, s * 0.7, -s, -s * 0.6, 0, -s)
  ctx.fill()
  ctx.restore()
}
