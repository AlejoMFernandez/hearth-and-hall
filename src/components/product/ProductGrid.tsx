import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import type { Product } from '@/lib/types'
import ProductCard from './ProductCard'

interface Props {
  products: readonly Product[]
}

export default function ProductGrid({ products }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const isFirstRun = useRef(true)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>(
          '[data-card]',
          ref.current!,
        )
        if (cards.length === 0) return

        if (isFirstRun.current) {
          // First mount — full stagger reveal from below.
          gsap.fromTo(
            cards,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.07,
            },
          )
          isFirstRun.current = false
        } else {
          // Subsequent runs (filter change) — quick pulse so the change reads
          // as intentional without the heavy entrance feeling.
          gsap.fromTo(
            cards,
            { opacity: 0.25, scale: 0.985 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.5,
              ease: 'power2.out',
              stagger: 0.03,
            },
          )
        }
      })
    },
    { scope: ref, dependencies: [products] },
  )

  if (products.length === 0) {
    return <EmptyState />
  }

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
    >
      {products.map((p, i) => (
        <div key={p.slug} data-card>
          <ProductCard product={p} index={i} />
        </div>
      ))}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-wood-900/20 bg-parchment-50/50 px-8 py-24 text-center">
      <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
        Nothing in the hall
      </p>
      <p className="mt-5 max-w-md font-display text-3xl text-wood-900">
        No pieces match these filters.
      </p>
      <p className="mt-3 max-w-md font-body text-sm text-wood-700">
        Try loosening the material or price range to see the rest of the room.
      </p>
    </div>
  )
}
