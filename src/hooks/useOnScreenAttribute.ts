import { useEffect, useRef } from 'react'

/**
 * Keeps `data-onscreen="true|false"` on the element in sync with whether it is
 * near the viewport. Sets the attribute directly, so toggling never re-renders.
 * Pair with CSS such as `data-[onscreen=false]:**:[animation-play-state:paused]`.
 */
export function useOnScreenAttribute<T extends Element>(rootMargin = '200px 0px') {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => el.setAttribute('data-onscreen', String(entry.isIntersecting)),
      { rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return ref
}
