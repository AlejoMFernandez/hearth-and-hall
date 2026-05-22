import type { Product } from '@/lib/types'
import {
  PRICE_BUCKETS,
  hasActiveFilters,
  type FilterState,
  type PriceBucket,
} from '@/lib/filters'

interface Props {
  /** All products in the category — used to derive the wood list. */
  products: readonly Product[]
  state: FilterState
  onChange: (next: FilterState) => void
  visibleCount: number
  totalCount: number
}

export default function CategoryFilters({
  products,
  state,
  onChange,
  visibleCount,
  totalCount,
}: Props) {
  const woods = Array.from(new Set(products.map(p => p.wood))).sort()

  const toggleWood = (wood: string) => {
    onChange({
      ...state,
      woods: state.woods.includes(wood)
        ? state.woods.filter(w => w !== wood)
        : [...state.woods, wood],
    })
  }

  const setPrice = (price: PriceBucket) => onChange({ ...state, price })

  const clear = () => onChange({ woods: [], price: 'all' })

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      {/* Count */}
      <div className="flex items-baseline justify-between gap-4 pb-5 lg:block lg:pb-6">
        <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
          Showing
        </p>
        <p className="font-display text-2xl text-wood-900 lg:mt-3 lg:text-3xl">
          {String(visibleCount).padStart(2, '0')}
          <span className="font-display text-wood-700"> / {String(totalCount).padStart(2, '0')}</span>
        </p>
      </div>

      {/* Material */}
      <FilterGroup title="Material">
        <div className="flex flex-wrap gap-x-2.5 gap-y-3">
          {woods.map(wood => {
            const selected = state.woods.includes(wood)
            return (
              <button
                key={wood}
                type="button"
                onClick={() => toggleWood(wood)}
                className={[
                  'rounded-full border px-4 py-2 font-body text-[13px] leading-tight transition-all duration-200',
                  selected
                    ? 'border-wood-900 bg-wood-900 text-parchment-100'
                    : 'border-wood-900/30 bg-transparent text-wood-800 hover:border-candle-500 hover:text-candle-500',
                ].join(' ')}
                aria-pressed={selected}
              >
                {wood}
              </button>
            )
          })}
        </div>
      </FilterGroup>

      {/* Price */}
      <FilterGroup title="Price">
        <ul className="space-y-4">
          {PRICE_BUCKETS.map(bucket => {
            const selected = state.price === bucket.id
            return (
              <li key={bucket.id}>
                <button
                  type="button"
                  onClick={() => setPrice(bucket.id)}
                  className={[
                    'group flex w-full items-center gap-3.5 py-1 text-left font-body text-[14px] transition-colors duration-200',
                    selected ? 'text-candle-500' : 'text-wood-800 hover:text-candle-500',
                  ].join(' ')}
                  aria-pressed={selected}
                >
                  <span
                    aria-hidden
                    className={[
                      'inline-block h-2 w-2 shrink-0 rounded-full border transition-all duration-200',
                      selected
                        ? 'border-candle-500 bg-candle-500 shadow-candle'
                        : 'border-wood-900/40 bg-transparent group-hover:border-candle-500',
                    ].join(' ')}
                  />
                  {bucket.label}
                </button>
              </li>
            )
          })}
        </ul>
      </FilterGroup>

      {/* Clear */}
      {hasActiveFilters(state) && (
        <button
          type="button"
          onClick={clear}
          className="mt-8 inline-flex items-center gap-2 font-accent text-[10px] uppercase tracking-[0.32em] text-burgundy transition-colors duration-200 hover:text-candle-500"
        >
          <span aria-hidden>×</span>
          Clear filters
        </button>
      )}
    </aside>
  )
}

function FilterGroup({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="border-t border-wood-900/15 py-8">
      <h3 className="mb-6 font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
        {title}
      </h3>
      {children}
    </div>
  )
}
