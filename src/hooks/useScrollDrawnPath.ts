import { RefObject, useEffect } from 'react'

/**
 * Reveals SVG paths (via stroke-dashoffset) as `container` scrolls past
 * a point `anchor` of the way down the viewport.
 */
export function useScrollDrawnPath(
  container: RefObject<Element | null>,
  paths: RefObject<SVGPathElement | null>[],
  /** Changes whenever the path geometry changes, so the length is re-measured. */
  pathKey: string,
  anchor = 0.65,
) {
  useEffect(() => {
    const wrap = container.current
    const els = paths.map((p) => p.current).filter((p): p is SVGPathElement => !!p)
    if (!wrap || els.length === 0) return

    // Each path is measured separately: braided strands are longer than the centre line
    const lengths = els.map((el) => el.getTotalLength())
    els.forEach((el, i) => (el.style.strokeDasharray = `${lengths[i]}`))

    let queued = false
    const update = () => {
      queued = false
      const rect = wrap.getBoundingClientRect()
      const reached = window.innerHeight * anchor - rect.top
      const progress = Math.min(1, Math.max(0, reached / rect.height))
      els.forEach((el, i) => (el.style.strokeDashoffset = `${lengths[i] * (1 - progress)}`))
    }
    const schedule = () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
    // Refs are stable; only geometry and anchor changes need a re-measure
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathKey, anchor])
}
