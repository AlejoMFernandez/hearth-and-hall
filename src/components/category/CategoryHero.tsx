import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import type { Category } from '@/lib/types'
import CinematicImage from '@/components/ui/CinematicImage'

interface Props {
  category: Category
  index: number
  count: number
}

export default function CategoryHero({ category, index, count }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const darkenRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Entry: eyebrow → name → tagline → description, gentle stagger.
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 1.2 },
      })
      tl.from('.cat-eyebrow', { opacity: 0, y: 14, duration: 0.9 })
        .from('.cat-name',     { opacity: 0, y: 36 }, '-=0.65')
        .from('.cat-tagline',  { opacity: 0, y: 18, duration: 1.0 }, '-=0.8')
        .from('.cat-desc',     { opacity: 0, y: 14, duration: 0.9 }, '-=0.75')

      // Soft scale-in on the background.
      gsap.from(bgRef.current, {
        scale: 1.06,
        duration: 2.2,
        ease: 'power2.out',
      })

      // Scroll-linked parallax + darken.
      const trigger = {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }

      gsap.fromTo(
        bgRef.current,
        { yPercent: -6 },
        { yPercent: 14, ease: 'none', scrollTrigger: trigger },
      )
      gsap.fromTo(
        darkenRef.current,
        { opacity: 0 },
        { opacity: 0.55, ease: 'none', scrollTrigger: trigger },
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-[72svh] overflow-hidden"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10 scale-[1.1] will-change-transform"
      >
        <CinematicImage
          src={category.image}
          alt={category.name}
          aspect=""
          label={category.name}
          containerClassName="size-full"
        />
      </div>

      {/* Static vignettes */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-iron-900/80 via-iron-900/45 to-iron-900/15" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-iron-900/85 via-transparent to-iron-900/20" />

      {/* Scroll-linked darken */}
      <div
        ref={darkenRef}
        className="pointer-events-none absolute inset-0 -z-10 bg-iron-900 opacity-0 will-change-[opacity]"
      />

      <div className="relative mx-auto flex min-h-[72svh] max-w-[1440px] flex-col justify-end px-6 pb-12 pt-24 text-parchment-100 sm:px-8 sm:pb-16 sm:pt-32">
        <p className="cat-eyebrow font-accent text-[11px] uppercase tracking-[0.36em] text-candle-400">
          Hall {String(index + 1).padStart(2, '0')} · {count} {count === 1 ? 'piece' : 'pieces'}
        </p>

        <h1 className="cat-name headline-cinematic mt-6 max-w-[20ch] font-display text-[clamp(3rem,7vw,6.5rem)] font-medium leading-[0.95] tracking-tight">
          {category.name}
        </h1>

        <p className="cat-tagline mt-6 max-w-2xl font-display text-2xl italic leading-snug text-parchment-200">
          {category.tagline}
        </p>

        <p className="cat-desc mt-6 max-w-xl font-body text-[15px] leading-relaxed text-parchment-200/85">
          {category.description}
        </p>
      </div>
    </section>
  )
}
