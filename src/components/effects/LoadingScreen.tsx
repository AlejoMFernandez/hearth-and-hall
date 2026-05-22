import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const STORAGE_KEY = 'hh-loader-shown'
const MIN_DURATION_MS = 1800
const MAX_DURATION_MS = 3500
const HERO_IMAGE = '/images/hero/workshop.png'

/**
 * First-paint reveal. A parchment-coloured veil sits over the page; the
 * wordmark fades in, holds, then the veil unrolls to the right (clip-path
 * inset) revealing the site. Honors reduced-motion and only fires once per
 * session — open the page in a new tab to see it again.
 */
export default function LoadingScreen() {
  const containerRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLDivElement>(null)

  const [hidden, setHidden] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    if (sessionStorage.getItem(STORAGE_KEY) === '1') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem(STORAGE_KEY, '1')
      return true
    }
    return false
  })

  // Lock scroll while the veil is up.
  useEffect(() => {
    if (hidden) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [hidden])

  useGSAP(
    () => {
      if (hidden) return

      // Pre-load the hero image so we don't expose the placeholder right after
      // the veil lifts. The unroll only fires once we've both:
      //   a) shown the wordmark for at least MIN_DURATION
      //   b) finished loading the hero (or hit MAX_DURATION as a failsafe)
      const start = performance.now()
      const img = new Image()
      img.src = HERO_IMAGE

      let triggered = false
      const triggerExit = () => {
        if (triggered) return
        triggered = true
        const elapsed = performance.now() - start
        const wait = Math.max(0, MIN_DURATION_MS - elapsed)
        window.setTimeout(runExit, wait)
      }

      img.onload = triggerExit
      img.onerror = triggerExit // don't get stuck if image is missing
      const failsafe = window.setTimeout(triggerExit, MAX_DURATION_MS)

      const runExit = () => {
        window.clearTimeout(failsafe)
        const tl = gsap.timeline({
          onComplete: () => {
            sessionStorage.setItem(STORAGE_KEY, '1')
            setHidden(true)
          },
        })

        // Wordmark gently lifts away
        tl.to(markRef.current, {
          opacity: 0,
          y: -8,
          duration: 0.6,
          ease: 'power2.in',
        })

        // Parchment unrolls left → right (the visible area collapses to the
        // right edge, revealing whatever sits underneath).
        tl.to(
          containerRef.current,
          {
            clipPath: 'inset(0 0 0 100%)',
            duration: 1.2,
            ease: 'power3.inOut',
          },
          '-=0.25',
        )
      }

      // Entry: wordmark rises into view
      gsap.from(markRef.current, {
        opacity: 0,
        y: 18,
        duration: 1.1,
        ease: 'power3.out',
      })

      return () => {
        window.clearTimeout(failsafe)
        img.onload = null
        img.onerror = null
      }
    },
    { scope: containerRef, dependencies: [hidden] },
  )

  if (hidden) return null

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[120] grid place-items-center bg-parchment-100"
      style={{ clipPath: 'inset(0 0 0 0)' }}
      aria-hidden
    >
      {/* warm ambient halo, matches the rest of the site */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_55%,rgba(245,199,106,0.18),transparent_70%)]" />

      {/* paper-grain noise overlay so it feels like parchment, not flat color */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.24  0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 0.6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          backgroundSize: '260px 260px',
        }}
      />

      <div ref={markRef} className="relative flex flex-col items-center gap-8 text-center">
        <Candle />

        <p className="font-display text-5xl text-wood-900 md:text-6xl">
          Hearth <span className="amp">&amp;</span> Hall
        </p>

        <p className="font-accent text-[10px] uppercase tracking-[0.42em] text-wood-700/80">
          Lighting the candles…
        </p>
      </div>
    </div>
  )
}

function Candle() {
  return (
    <svg
      width="44"
      height="72"
      viewBox="0 0 44 72"
      className="text-candle-500 drop-shadow-[0_0_28px_rgba(245,199,106,0.55)]"
      aria-hidden
    >
      {/* flame */}
      <path
        d="M22 0 C18 7 16 11 18 16 C19.5 18 22 19 22 21 C22 19 24.5 18 26 16 C28 11 26 7 22 0Z"
        fill="currentColor"
      >
        <animate
          attributeName="opacity"
          values="0.85;1;0.9;1"
          dur="2.4s"
          repeatCount="indefinite"
        />
      </path>
      {/* wick */}
      <rect x="21.5" y="21" width="1" height="5" fill="#3d2914" />
      {/* candle body */}
      <rect x="15" y="26" width="14" height="40" fill="#f4ead5" opacity="0.85" />
      {/* holder */}
      <rect x="12" y="66" width="20" height="6" rx="1" fill="#3d2914" />
    </svg>
  )
}
