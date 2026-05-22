import type { Product } from './types'

export type PriceBucket = 'all' | 'lt300' | '300-700' | 'gt700'

interface BucketDef {
  id: PriceBucket
  label: string
  test: (p: Product) => boolean
}

export const PRICE_BUCKETS: readonly BucketDef[] = [
  { id: 'all',     label: 'Any price',       test: () => true },
  { id: 'lt300',   label: 'Under €300',      test: p => p.price < 300 },
  { id: '300-700', label: '€300 — €700',     test: p => p.price >= 300 && p.price < 700 },
  { id: 'gt700',   label: '€700 and above',  test: p => p.price >= 700 },
]

export function getPriceBucket(id: PriceBucket): BucketDef {
  return PRICE_BUCKETS.find(b => b.id === id) ?? PRICE_BUCKETS[0]
}

export interface FilterState {
  woods: string[]
  price: PriceBucket
}

export const EMPTY_FILTERS: FilterState = { woods: [], price: 'all' }

export function applyFilters(
  products: readonly Product[],
  state: FilterState,
): Product[] {
  const priceTest = getPriceBucket(state.price).test
  return products.filter(p => {
    const woodOk = state.woods.length === 0 || state.woods.includes(p.wood)
    return woodOk && priceTest(p)
  })
}

export function hasActiveFilters(state: FilterState): boolean {
  return state.woods.length > 0 || state.price !== 'all'
}
