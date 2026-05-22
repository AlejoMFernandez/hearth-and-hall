import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

let lenis: Lenis | null = null
let tick: ((time: number) => void) | null = null

/**
 * Boot smooth scroll. Returns a cleanup function suitable for useEffect.
 *
 * - Skips entirely when the user prefers reduced motion (native scroll).
 * - Wires Lenis' scroll events into ScrollTrigger so pinning + scrub stay in
 *   sync with the inertial scroll position.
 * - Drives Lenis from GSAP's ticker, which avoids double RAF loops.
 */
export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => {}
  if (lenis) return cleanup // idempotent

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return () => {}

  lenis = new Lenis({
    duration: 1.35,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
    smoothWheel: true,
  })

  lenis.on('scroll', ScrollTrigger.update)

  tick = (time: number) => {
    lenis?.raf(time * 1000)
  }
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  ScrollTrigger.refresh()

  return cleanup
}

function cleanup() {
  if (tick) gsap.ticker.remove(tick)
  tick = null
  lenis?.destroy()
  lenis = null
}

export function getLenis(): Lenis | null {
  return lenis
}
