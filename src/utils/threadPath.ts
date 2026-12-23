/**
 * Builds an SVG path for the red thread: a meander that sweeps between the
 * side gutters, passing through the centre, with a small loop every few swings.
 */
export function buildThreadPath(width: number, height: number): string {
  if (!width || !height) return ''
  const mobile = width < 768
  const left = width * (mobile ? 0.04 : 0.06)
  const right = width * (mobile ? 0.96 : 0.94)
  const centre = width * 0.5
  const step = mobile ? 520 : 700

  // Finish a little above the bottom so curves and glow aren't clipped
  const end = Math.max(0, height - 80)

  let d = `M ${centre} 0`
  for (let y = 0, swing = 0; y < end; swing++) {
    const nextY = Math.min(end, y + step)
    const x = swing % 2 === 0 ? left : right
    const midY = (y + nextY) / 2
    d += ` C ${centre} ${y + step * 0.25}, ${x} ${midY - step * 0.25}, ${x} ${midY}`
    if (swing % 3 === 1 && !mobile && nextY - y === step) d += loopAt(x < centre ? 1 : -1)
    d += ` S ${centre} ${nextY - step * 0.15}, ${centre} ${nextY}`
    y = nextY
  }
  return d
}

/** A little knot, as if the thread caught on itself. */
function loopAt(dir: 1 | -1, r = 26): string {
  return ` c ${dir * r} 0, ${dir * r} ${r * 1.6}, 0 ${r * 1.6} c ${-dir * r} 0, ${-dir * r} ${-r * 0.8}, 0 ${-r * 0.8}`
}
