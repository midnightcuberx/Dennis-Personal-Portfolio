import type { CanvasScene } from '@/hooks/useAnimatedCanvas'

type ShootingStar = { x: number; y: number; vx: number; vy: number; life: number; max: number }

/** Only once the comet has faded, so the two never compete */
const START_AFTER_PROGRESS = 0.3
const MIN_GAP_MS = 8000
const EXTRA_GAP_MS = 10000

/** A rare shooting star in the night sky, after the comet has gone. */
export function createShootingStarScene(): CanvasScene {
  const stars: ShootingStar[] = []
  let untilNext = MIN_GAP_MS

  return {
    draw({ ctx, width, height, dt, progress }) {
      untilNext -= dt * 1000
      if (untilNext <= 0 && progress > START_AFTER_PROGRESS) {
        stars.push(spawn(width, height))
        untilNext = MIN_GAP_MS + Math.random() * EXTRA_GAP_MS
      }

      ctx.lineWidth = 1.5
      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i]
        s.life += dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        const alpha = Math.sin(Math.PI * (s.life / s.max))
        const tailX = s.x - s.vx * 0.18
        const tailY = s.y - s.vy * 0.18
        const gradient = ctx.createLinearGradient(s.x, s.y, tailX, tailY)
        gradient.addColorStop(0, `rgba(255,255,255,${alpha})`)
        gradient.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.strokeStyle = gradient
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(tailX, tailY)
        ctx.stroke()
        if (s.life >= s.max) stars.splice(i, 1)
      }
    },
  }
}

function spawn(width: number, height: number): ShootingStar {
  const fromLeft = Math.random() < 0.5
  return {
    x: fromLeft ? Math.random() * width * 0.5 : width * (0.5 + Math.random() * 0.5),
    y: Math.random() * height * 0.4,
    vx: (fromLeft ? 1 : -1) * (500 + Math.random() * 300),
    vy: 220 + Math.random() * 160,
    life: 0,
    max: 0.9 + Math.random() * 0.5,
  }
}
