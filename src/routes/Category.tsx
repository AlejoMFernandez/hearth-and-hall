import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { categories, getCategory } from '@/data/categories'
import { getProductsByCategory } from '@/data/products'
import { applyFilters, EMPTY_FILTERS, type FilterState } from '@/lib/filters'
import CategoryHero from '@/components/category/CategoryHero'
import CategoryFilters from '@/components/category/CategoryFilters'
import ProductGrid from '@/components/product/ProductGrid'

export default function Category() {
  const { slug = '' } = useParams<{ slug: string }>()
  const category = getCategory(slug)

  const index = useMemo(
    () => categories.findIndex(c => c.slug === slug),
    [slug],
  )
  const all = useMemo(
    () => (category ? getProductsByCategory(category.slug) : []),
    [category],
  )

  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS)
  const visible = useMemo(() => applyFilters(all, filters), [all, filters])

  if (!category) return <NotFound slug={slug} />

  return (
    <>
      <CategoryHero category={category} index={index} count={all.length} />

      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[260px_1fr] lg:gap-y-12">
          <CategoryFilters
            products={all}
            state={filters}
            onChange={setFilters}
            visibleCount={visible.length}
            totalCount={all.length}
          />
          <ProductGrid products={visible} />
        </div>
      </section>
    </>
  )
}

function NotFound({ slug }: { slug: string }) {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[800px] flex-col justify-center px-8 text-center">
      <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
        Off the map
      </p>
      <h1 className="mt-6 font-display text-5xl text-wood-900">
        That hall isn't in the castle.
      </h1>
      <p className="mt-6 font-body text-wood-800">
        We don't have a hall called <em>{slug || '—'}</em>.
      </p>
      <Link
        to="/"
        className="mt-10 self-center font-accent text-[10px] uppercase tracking-[0.32em] text-candle-500 transition-colors duration-300 hover:text-wood-900"
      >
        ← Back to the courtyard
      </Link>
    </section>
  )
}
