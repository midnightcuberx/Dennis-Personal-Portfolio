import { useEffect, useState } from 'react'

/** True once the page has scrolled past `offset` pixels. */
export function useHasScrolled(offset = 10) {
  const [hasScrolled, setHasScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return hasScrolled
}
