import { Link } from 'react-router-dom'
import { featuredProducts } from '@/data/products'
import ProductCard from '@/components/product/ProductCard'

export default function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-20 pt-24 sm:px-8 sm:pb-32 sm:pt-32">
      <header className="flex items-end justify-between gap-10 border-b border-wood-900/15 pb-10">
        <div>
          <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
            Selected works
          </p>
          <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] text-wood-900">
            Pieces leaving the workshop this season.
          </h2>
        </div>
        <Link
          to="/category/banquet-hall"
          className="hidden font-accent text-[10px] uppercase tracking-[0.32em] text-wood-700 transition-colors duration-300 hover:text-candle-500 md:inline-block"
        >
          See all halls →
        </Link>
      </header>

      <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProducts.map((product, i) => (
          <ProductCard key={product.slug} product={product} index={i} />
        ))}
      </div>
    </section>
  )
}
