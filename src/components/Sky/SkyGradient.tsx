'use client'

import React, { useCallback, useRef } from 'react'
import { useScrollProgress } from '@/hooks/useScrollProgress'

/** Night arrives over the first part of the page. */
const NIGHT_BY = 0.45

/** Dusk gradient that cross-fades into a night sky as you scroll. */
const SkyGradient: React.FC = () => {
  const nightRef = useRef<HTMLDivElement>(null)

  const onProgress = useCallback((progress: number) => {
    if (nightRef.current) {
      nightRef.current.style.opacity = String(Math.min(1, progress / NIGHT_BY))
    }
  }, [])
  useScrollProgress(onProgress)

  return (
    <>
      <div className="absolute inset-0 bg-linear-to-b from-[#1a1d5c] via-[#a3609e] via-50% to-[#ffd6a8]" />
      <div
        ref={nightRef}
        className="absolute inset-0 opacity-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(91,63,143,0.55),transparent_60%),linear-gradient(180deg,#03061a_0%,#0a0f33_45%,#171a52_100%)]"
      />
    </>
  )
}

export default SkyGradient
