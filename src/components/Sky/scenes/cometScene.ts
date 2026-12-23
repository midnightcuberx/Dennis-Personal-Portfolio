import type { CanvasScene } from '@/hooks/useAnimatedCanvas'

const PERIOD_MS = 28000

/** A slow comet with a split, multi-coloured tail, seen near the top of the page. */
export function createCometScene(): CanvasScene {
  return {
    draw({ ctx, width, height, now, progress }) {
      const k = (now % PERIOD_MS) / PERIOD_MS
      const fade = Math.max(0, 1 - progress * 2.2) * Math.sin(Math.PI * Math.min(1, k * 1.05))
      if (fade <= 0.01) return

      const start = { x: width * 1.1, y: height * -0.05 }
      const end = { x: width * -0.1, y: height * 0.75 }
      const head = { x: start.x + (end.x - start.x) * k, y: start.y + (end.y - start.y) * k }
      const angle = Math.atan2(end.y - start.y, end.x - start.x)
      const tail = Math.min(width, height) * 0.55

      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      drawTail(ctx, head, angle, 0, tail, 3, [190, 220, 255], fade)
      drawTail(ctx, head, angle, 0.06, tail * 0.75, 1.6, [255, 170, 200], fade)
      drawTail(ctx, head, angle, -0.05, tail * 0.6, 1.2, [170, 160, 255], fade)
      drawHead(ctx, head, fade)
      ctx.restore()
    },
  }
}

type Point = { x: number; y: number }

function drawTail(
  ctx: CanvasRenderingContext2D,
  head: Point,
  angle: number,
  spread: number,
  length: number,
  lineWidth: number,
  [r, g, b]: number[],
  fade: number,
) {
  const a = angle + Math.PI + spread
  const tip = { x: head.x + Math.cos(a) * length, y: head.y + Math.sin(a) * length }
  const bend = spread * length * 0.3
  const control = {
    x: head.x + Math.cos(a) * length * 0.5 + Math.cos(a + Math.PI / 2) * bend,
    y: head.y + Math.sin(a) * length * 0.5 + Math.sin(a + Math.PI / 2) * bend,
  }
  const gradient = ctx.createLinearGradient(head.x, head.y, tip.x, tip.y)
  gradient.addColorStop(0, `rgba(${r},${g},${b},${0.85 * fade})`)
  gradient.addColorStop(1, `rgba(${r},${g},${b},0)`)
  ctx.strokeStyle = gradient
  ctx.lineWidth = lineWidth
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(head.x, head.y)
  ctx.quadraticCurveTo(control.x, control.y, tip.x, tip.y)
  ctx.stroke()
}

function drawHead(ctx: CanvasRenderingContext2D, head: Point, fade: number) {
  const radius = 28
  const glow = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, radius)
  glow.addColorStop(0, `rgba(255,255,255,${0.95 * fade})`)
  glow.addColorStop(0.3, `rgba(200,225,255,${0.45 * fade})`)
  glow.addColorStop(1, 'rgba(200,225,255,0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(head.x, head.y, radius, 0, Math.PI * 2)
  ctx.fill()
}
