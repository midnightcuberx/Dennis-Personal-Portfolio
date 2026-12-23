/** How far down the page the user has scrolled, from 0 (top) to 1 (bottom). */
export function getScrollProgress(): number {
  const max = document.documentElement.scrollHeight - window.innerHeight
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
}
