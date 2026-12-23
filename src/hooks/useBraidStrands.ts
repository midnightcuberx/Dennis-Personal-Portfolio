import { RefObject, useLayoutEffect, useState } from 'react'
import { braidStrands, type BraidOptions } from '@/utils/braid'

/** Two braided strand paths that follow the rendered `base` path whenever `d` changes. */
export function useBraidStrands(
  base: RefObject<SVGPathElement | null>,
  d: string,
  options?: BraidOptions,
): [string, string] {
  const [strands, setStrands] = useState<[string, string]>(['', ''])

  useLayoutEffect(() => {
    if (!base.current || !d) return
    setStrands(braidStrands(base.current, options))
    // Options are static per caller; only the geometry needs to trigger a rebuild
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d])

  return strands
}
