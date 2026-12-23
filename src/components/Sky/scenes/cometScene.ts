import type { CanvasScene } from '@/hooks/useAnimatedCanvas'

/** One slow pass across the upper sky, in ms */
const PASS_MS = 90000
/** Scroll progress over which the comet breaks in two */
const SPLIT_FROM = 0.02
const SPLIT_TO = 0.16
/** Scroll progress over which the fragments fade away */
const FADE_FROM = 0.18
const FADE_TO = 0.34

type Point = { x: number; y: number }
type Rgb = [number, number, number]
type Spark = { t: number; side: number; drift: number; size: number; phase: number }

/**
 * A large, slow comet drifting across the twilight sky. As you scroll,
 * it splits into two glowing fragments that drift apart and fade into the night.
 */
export function createCometScene(): CanvasScene {
  // Debris shed between the fragments as they separate
  const sparks: Spark[] = Array.from({ length: 18 }, () => ({
    t: Math.random(),
    side: Math.random() < 0.5 ? -1 : 1,
    drift: 0.3 + Math.random() * 0.7,
    size: 0.6 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
  }))

  return {
    draw({ ctx, width, height, now, progress }) {
      const visibility = 1 - smoothstep(FADE_FROM, FADE_TO, progress)
      if (visibility <= 0.01) return

      // Slow drift along a short diagonal; fades in and out at the ends of each pass
      // Start partway through the pass so the comet is visible as soon as the page loads
      const k = ((now + PASS_MS * 0.15) % PASS_MS) / PASS_MS
      const edgeFade = smoothstep(0, 0.08, k) * (1 - smoothstep(0.92, 1, k))
      const alpha = visibility * edgeFade
      if (alpha <= 0.01) return

      const start = { x: width * 0.92, y: height * 0.08 }
      const end = { x: width * 0.38, y: height * 0.42 }
      const head = lerpPoint(start, end, k)
      const angle = Math.atan2(end.y - start.y, end.x - start.x)
      const scale = Math.min(width, height)
      const tail = scale * 0.7

      const split = smoothstep(SPLIT_FROM, SPLIT_TO, progress)
      // Perpendicular to the direction of travel
      const normal = { x: -Math.sin(angle), y: Math.cos(angle) }
      const separation = split * scale * 0.16

      ctx.save()
      ctx.globalCompositeOperation = 'lighter'

      if (split < 0.02) {
        drawFragment(ctx, head, angle, tail, 1, alpha, scale)
      } else {
        // The larger fragment keeps course; the smaller one veers off and lags behind
        const a = {
          x: head.x + normal.x * separation * 0.35,
          y: head.y + normal.y * separation * 0.35,
        }
        const b = {
          x: head.x - normal.x * separation - Math.cos(angle) * separation * 0.4,
          y: head.y - normal.y * separation - Math.sin(angle) * separation * 0.4,
        }
        drawFragment(ctx, a, angle - split * 0.05, tail, 1 - split * 0.15, alpha, scale)
        drawFragment(ctx, b, angle + split * 0.12, tail * 0.8, 0.75, alpha, scale)
        drawSparks(ctx, sparks, a, b, now, split, alpha)
      }
      ctx.restore()
    },
  }
}

/** A comet head with a three-colour tail streaming behind it. */
function drawFragment(
  ctx: CanvasRenderingContext2D,
  head: Point,
  angle: number,
  tail: number,
  size: number,
  alpha: number,
  scale: number,
) {
  drawTail(ctx, head, angle, 0, tail * size, 4 * size, [190, 220, 255], alpha)
  drawTail(ctx, head, angle, 0.07, tail * 0.8 * size, 2 * size, [255, 170, 200], alpha)
  drawTail(ctx, head, angle, -0.06, tail * 0.65 * size, 1.6 * size, [170, 160, 255], alpha)
  drawHead(ctx, head, Math.max(24, scale * 0.06) * size, alpha)
}

function drawTail(
  ctx: CanvasRenderingContext2D,
  head: Point,
  angle: number,
  spread: number,
  length: number,
  lineWidth: number,
  [r, g, b]: Rgb,
  alpha: number,
) {
  const a = angle + Math.PI + spread
  const tip = { x: head.x + Math.cos(a) * length, y: head.y + Math.sin(a) * length }
  const bend = spread * length * 0.3
  const control = {
    x: head.x + Math.cos(a) * length * 0.5 + Math.cos(a + Math.PI / 2) * bend,
    y: head.y + Math.sin(a) * length * 0.5 + Math.sin(a + Math.PI / 2) * bend,
  }
  const gradient = ctx.createLinearGradient(head.x, head.y, tip.x, tip.y)
  gradient.addColorStop(0, `rgba(${r},${g},${b},${0.9 * alpha})`)
  gradient.addColorStop(1, `rgba(${r},${g},${b},0)`)
  ctx.strokeStyle = gradient
  ctx.lineWidth = lineWidth
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(head.x, head.y)
  ctx.quadraticCurveTo(control.x, control.y, tip.x, tip.y)
  ctx.stroke()
}

function drawHead(ctx: CanvasRenderingContext2D, head: Point, radius: number, alpha: number) {
  const glow = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, radius)
  glow.addColorStop(0, `rgba(255,255,255,${alpha})`)
  glow.addColorStop(0.2, `rgba(220,235,255,${0.6 * alpha})`)
  glow.addColorStop(1, 'rgba(200,225,255,0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(head.x, head.y, radius, 0, Math.PI * 2)
  ctx.fill()
}

/** Small glowing specks scattered between the separating fragments. */
function drawSparks(
  ctx: CanvasRenderingContext2D,
  sparks: Spark[],
  a: Point,
  b: Point,
  now: number,
  split: number,
  alpha: number,
) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const nx = -dy
  const ny = dx
  for (const s of sparks) {
    const flicker = 0.5 + 0.5 * Math.sin(now * 0.004 + s.phase)
    const x = a.x + dx * s.t + nx * s.side * s.drift * 0.15
    const y = a.y + dy * s.t + ny * s.side * s.drift * 0.15
    ctx.fillStyle = `rgba(255,230,240,${alpha * split * flicker * 0.8})`
    ctx.beginPath()
    ctx.arc(x, y, s.size, 0, Math.PI * 2)
    ctx.fill()
  }
}

function smoothstep(from: number, to: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

function lerpPoint(a: Point, b: Point, t: number): Point {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
}
