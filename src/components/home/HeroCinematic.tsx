import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import CinematicImage from '@/components/ui/CinematicImage'

export default function HeroCinematic() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef      = useRef<HTMLDivElement>(null)
  const darkenRef  = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const titleRef   = useRef<HTMLHeadingElement>(null)
  const subRef     = useRef<HTMLParagraphElement>(null)
  const cueRef     = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // ── Entry sequence ──────────────────────────────────────────────
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 1.4 },
      })
      tl.from(eyebrowRef.current, { opacity: 0, y: 18, duration: 1.0 })
        .from(titleRef.current,   { opacity: 0, y: 48 }, '-=0.7')
        .from(subRef.current,     { opacity: 0, y: 20, duration: 1.1 }, '-=0.85')
        .from(cueRef.current,     { opacity: 0, x: -18, duration: 1.0 }, '-=0.8')

      // Background also breathes in (slight zoom-out from 1.08 → 1)
      gsap.from(bgRef.current, {
        scale: 1.08,
        duration: 2.6,
        ease: 'power2.out',
      })

      // ── Scroll-linked: parallax + darkening + content drift up ─────
      const scrollTrigger = {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }

      gsap.fromTo(
        bgRef.current,
        { yPercent: -8 },
        { yPercent: 12, ease: 'none', scrollTrigger },
      )

      gsap.to(contentRef.current, {
        yPercent: -22,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger,
      })

      gsap.fromTo(
        darkenRef.current,
        { opacity: 0 },
        { opacity: 0.75, ease: 'none', scrollTrigger },
      )
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="relative isolate min-h-[100svh] overflow-hidden">
      {/* Background image — full-bleed cinematic shot, scaled for parallax headroom */}
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10 scale-[1.12] will-change-transform"
      >
        <CinematicImage
          src="/images/hero/workshop.png"
          alt="A medieval workshop at dusk, lit by a single candle."
          aspect=""
          label="Hero · workshop at dusk"
          containerClassName="size-full"
        />
      </div>

      {/* Static vignettes — always present so the headline reads on first paint */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-iron-900/85 via-iron-900/55 to-iron-900/20" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-iron-900/70 via-transparent to-iron-900/30" />

      {/* Scroll-linked darken layer — fades in as the user scrolls past the hero */}
      <div
        ref={darkenRef}
        className="pointer-events-none absolute inset-0 -z-10 bg-iron-900 opacity-0 will-change-[opacity]"
      />

      {/* Foreground */}
      <div
        ref={contentRef}
        className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-24 text-parchment-100 will-change-transform sm:px-8 sm:pb-24 sm:pt-32"
      >
        <p
          ref={eyebrowRef}
          className="font-accent text-[11px] uppercase tracking-[0.36em] text-candle-400"
        >
          Est. Anno MMXXVI · Provincia Lyonnaise
        </p>

        <h1
          ref={titleRef}
          className="headline-cinematic mt-6 max-w-[20ch] font-display text-[clamp(3.5rem,8.5vw,9rem)] font-medium leading-[0.95] tracking-tight"
        >
          Furniture for the
          <br />
          slow hours of the
          <br />
          <span className="italic text-candle-400">house.</span>
        </h1>

        <p
          ref={subRef}
          className="mt-10 max-w-lg font-body text-lg leading-relaxed text-parchment-200"
        >
          Tables that hold long meals. Chairs that hold long conversations.
          Each piece carved, smoked and signed by the maker in a workshop
          the size of a barn.
        </p>

        {/* Scroll cue */}
        <div
          ref={cueRef}
          className="mt-16 flex items-center gap-4 font-accent text-[10px] uppercase tracking-[0.34em] text-parchment-200/70"
        >
          <span className="block h-px w-12 bg-parchment-200/60" />
          Scroll into the hall
        </div>
      </div>
    </section>
  )
}
