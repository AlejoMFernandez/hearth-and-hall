import { Link } from 'react-router-dom'
import type { Product } from '@/lib/types'
import ProductCard from './ProductCard'

interface Props {
  products: readonly Product[]
  hallName: string
  hallSlug: string
}

export default function RelatedProducts({ products, hallName, hallSlug }: Props) {
  if (products.length === 0) return null

  const trimmed = products.slice(0, 3)

  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-20 sm:px-8 sm:pb-32">
      <header className="flex items-end justify-between gap-10 border-b border-wood-900/15 pb-10">
        <div>
          <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
            Same guild
          </p>
          <h2 className="mt-5 max-w-[20ch] font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.05] text-wood-900">
            Other pieces from the {hallName}.
          </h2>
        </div>
        <Link
          to={`/category/${hallSlug}`}
          className="hidden font-accent text-[10px] uppercase tracking-[0.32em] text-wood-700 transition-colors duration-300 hover:text-candle-500 md:inline-block"
        >
          All of the {hallName} →
        </Link>
      </header>

      <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {trimmed.map((p, i) => (
          <ProductCard key={p.slug} product={p} index={i} />
        ))}
      </div>
    </section>
  )
}
