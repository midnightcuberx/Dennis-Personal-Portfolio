export interface BraidOptions {
  /** How far each strand swings from the centre line, in px */
  amplitude?: number
  /** Distance along the path for one full twist, in px */
  wavelength?: number
  /** Spacing between sampled points, in px */
  step?: number
}

/**
 * Builds two strands that twist around a centre path, like a braided cord.
 * Each strand is offset along the path's normal by an opposite sine wave,
 * so they cross every half wavelength.
 */
export function braidStrands(
  base: SVGPathElement,
  { amplitude = 6, wavelength = 56, step = 4 }: BraidOptions = {},
): [string, string] {
  const total = base.getTotalLength()
  if (!total) return ['', '']

  const strands: [string[], string[]] = [[], []]
  // Ease the swing in and out so the braid starts and ends on the centre line
  const ramp = wavelength

  for (let s = 0; s <= total; s += step) {
    const p = base.getPointAtLength(s)
    const ahead = base.getPointAtLength(Math.min(total, s + 1))
    const behind = base.getPointAtLength(Math.max(0, s - 1))
    const dx = ahead.x - behind.x
    const dy = ahead.y - behind.y
    const len = Math.hypot(dx, dy) || 1
    const nx = -dy / len
    const ny = dx / len

    const envelope = Math.min(1, s / ramp, (total - s) / ramp)
    const offset = amplitude * envelope * Math.sin((s / wavelength) * Math.PI * 2)

    strands[0].push(`${(p.x + nx * offset).toFixed(1)} ${(p.y + ny * offset).toFixed(1)}`)
    strands[1].push(`${(p.x - nx * offset).toFixed(1)} ${(p.y - ny * offset).toFixed(1)}`)
  }

  return [`M ${strands[0].join(' L ')}`, `M ${strands[1].join(' L ')}`]
}
