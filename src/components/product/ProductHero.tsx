import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import type { Category, Product } from '@/lib/types'
import CinematicImage from '@/components/ui/CinematicImage'

interface Props {
  product: Product
  category: Category | undefined
  hallIndex: number
}

export default function ProductHero({ product, category, hallIndex }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Background scale-in and parallax. The view-transition handles the
      // visual handoff from the card; this gives the hero some life after
      // it has settled.
      gsap.from(bgRef.current, {
        scale: 1.04,
        duration: 2.2,
        ease: 'power2.out',
      })

      gsap.fromTo(
        bgRef.current,
        { yPercent: -5 },
        {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    })
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-[85svh] overflow-hidden"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10 scale-[1.08] will-change-transform"
      >
        <CinematicImage
          src={product.images[0]}
          alt={product.name}
          aspect=""
          label={product.name}
          containerClassName="size-full"
        />
      </div>

      {/* Vignettes */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-iron-900/80 via-iron-900/15 to-iron-900/30" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-iron-900/45 via-transparent to-iron-900/10" />

      {/* Breadcrumb top-left */}
      <div className="absolute inset-x-0 top-0 z-10 mx-auto max-w-[1440px] px-6 pt-6 sm:px-8 sm:pt-8">
        {category && (
          <Link
            to={`/category/${category.slug}`}
            className="font-accent text-[10px] uppercase tracking-[0.34em] text-parchment-100/85 transition-colors duration-300 hover:text-candle-400"
          >
            ← {category.name}
          </Link>
        )}
      </div>

      {/* Headline strip at the bottom */}
      <div className="relative mx-auto flex min-h-[85svh] max-w-[1440px] flex-col justify-end px-6 pb-12 pt-24 text-parchment-100 sm:px-8 sm:pb-16 sm:pt-32">
        <p className="font-accent text-[11px] uppercase tracking-[0.36em] text-candle-400">
          {category ? `Hall ${String(hallIndex + 1).padStart(2, '0')} · ${category.name}` : 'A piece'}
        </p>

        <h1 className="headline-cinematic mt-6 max-w-[22ch] font-display text-[clamp(3rem,7vw,6.5rem)] font-medium leading-[0.95] tracking-tight">
          {product.name}
        </h1>

        <p className="mt-5 font-display text-xl italic text-parchment-200/90">
          by {product.artisan}
        </p>
      </div>
    </section>
  )
}
