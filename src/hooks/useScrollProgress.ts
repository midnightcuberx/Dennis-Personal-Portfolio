import { useEffect } from 'react'
import { getScrollProgress } from '@/utils/scroll'

/**
 * Calls `onProgress` with the page scroll progress (0–1) on mount,
 * on scroll and on resize, at most once per animation frame.
 */
export function useScrollProgress(onProgress: (progress: number) => void) {
  useEffect(() => {
    let queued = false
    const update = () => {
      queued = false
      onProgress(getScrollProgress())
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
  }, [onProgress])
}
