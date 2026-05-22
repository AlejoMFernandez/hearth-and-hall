export type CategorySlug = 'thrones' | 'banquet-hall' | 'workshop' | 'hearth'

export interface Category {
  slug: CategorySlug
  name: string
  tagline: string
  description: string
  image: string
}

export interface Product {
  slug: string
  name: string
  category: CategorySlug
  wood: string
  dimensions: string
  price: number
  currency: string
  images: string[]
  description: string
  artisan: string
  featured?: boolean
}
