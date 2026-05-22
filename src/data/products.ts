import type { Product } from '@/lib/types'

export const products: readonly Product[] = [
  // ─── Throne Room ────────────────────────────────────────────────────
  {
    slug: 'silla-roble-coronado',
    name: 'The Crowned Oak Chair',
    category: 'thrones',
    wood: 'French solid oak',
    dimensions: '95 × 50 × 45 cm',
    price: 320,
    currency: '€',
    images: ['/images/products/silla-roble-coronado.png'],
    description:
      'Hand-carved and smoked over pine. A throne for judgment or for rest, depending on the hour.',
    artisan: 'Thomas the Carpenter',
    featured: true,
  },
  {
    slug: 'banco-del-juez',
    name: "The Judge's Bench",
    category: 'thrones',
    wood: 'Blackened ash',
    dimensions: '120 × 180 × 55 cm',
    price: 890,
    currency: '€',
    images: ['/images/products/banco-del-juez.png'],
    description:
      'A long high-backed bench, built for three verdicts before dessert.',
    artisan: 'Inez the Joiner',
    featured: true,
  },
  {
    slug: 'sillon-lirio-de-anjou',
    name: 'The Lily of Anjou Armchair',
    category: 'thrones',
    wood: 'Walnut + linen',
    dimensions: '108 × 62 × 58 cm',
    price: 540,
    currency: '€',
    images: ['/images/products/sillon-lirio-de-anjou.png'],
    description:
      'Raw linen upholstery on a smoked walnut frame. Built for long nights with a book in hand.',
    artisan: 'Thomas the Carpenter',
  },

  // ─── Banquet Hall ───────────────────────────────────────────────────
  {
    slug: 'mesa-refectorio-compostela',
    name: 'The Compostela Refectory Table',
    category: 'banquet-hall',
    wood: 'Galician chestnut',
    dimensions: '280 × 95 × 76 cm',
    price: 1480,
    currency: '€',
    images: ['/images/products/mesa-refectorio-compostela.png'],
    description:
      'A single-plank top with grain like a topographic map. Legs reclaimed from an 18th-century barn beam.',
    artisan: 'Matthias the Sawyer',
    featured: true,
  },
  {
    slug: 'trestle-mesa-vespertina',
    name: 'The Vespertine Trestle Table',
    category: 'banquet-hall',
    wood: 'Pine + iron',
    dimensions: '180 × 75 × 72 cm',
    price: 620,
    currency: '€',
    images: ['/images/products/trestle-mesa-vespertina.png'],
    description:
      'Wrought-iron trestles, pine top with intentional scorch marks. Breaks down in silence.',
    artisan: 'Inez the Joiner',
    featured: true,
  },
  {
    slug: 'mesa-cantico',
    name: 'The Canticle Table',
    category: 'banquet-hall',
    wood: 'Smoked oak',
    dimensions: '240 × 90 × 76 cm',
    price: 1120,
    currency: '€',
    images: ['/images/products/mesa-cantico.png'],
    description:
      'A long, narrow board made for a single row of guests and a single conversation.',
    artisan: 'Matthias the Sawyer',
  },

  // ─── Workshop ───────────────────────────────────────────────────────
  {
    slug: 'cofre-llave-de-hierro',
    name: 'The Iron Key Chest',
    category: 'workshop',
    wood: 'Oak + forged iron',
    dimensions: '80 × 45 × 50 cm',
    price: 420,
    currency: '€',
    images: ['/images/products/cofre-llave-de-hierro.png'],
    description:
      'Hinges and lock hand-forged in the smithy next door. The key weighs just enough not to lose.',
    artisan: 'Beatrice the Smith',
    featured: true,
  },
  {
    slug: 'baul-rio-de-roble',
    name: 'The Oak River Trunk',
    category: 'workshop',
    wood: 'Quarter-sawn oak',
    dimensions: '110 × 50 × 55 cm',
    price: 380,
    currency: '€',
    images: ['/images/products/baul-rio-de-roble.png'],
    description:
      'Grain perfectly aligned along the lid, like flowing water. Soft-close lid, hand-bevelled edges.',
    artisan: 'Thomas the Carpenter',
  },
  {
    slug: 'arcon-sello-del-gremio',
    name: 'The Guild Seal Coffer',
    category: 'workshop',
    wood: 'Cedar + bronze',
    dimensions: '130 × 60 × 65 cm',
    price: 690,
    currency: '€',
    images: ['/images/products/arcon-sello-del-gremio.png'],
    description:
      'Guild seal branded into the underside of the lid. Lined with wax-treated linen.',
    artisan: 'Beatrice the Smith',
  },

  // ─── Hearth ─────────────────────────────────────────────────────────
  {
    slug: 'candelabro-tres-mechas',
    name: 'The Three Wicks Candelabra',
    category: 'hearth',
    wood: 'Hammered iron',
    dimensions: '42 × 28 × 28 cm',
    price: 180,
    currency: '€',
    images: ['/images/products/candelabro-tres-mechas.png'],
    description:
      'Three asymmetric arms. Three beeswax candles included — one for each slow conversation.',
    artisan: 'Beatrice the Smith',
    featured: true,
  },
  {
    slug: 'lampara-vigilia',
    name: 'The Vigil Lamp',
    category: 'hearth',
    wood: 'Iron + amber glass',
    dimensions: '36 × 18 × 18 cm',
    price: 260,
    currency: '€',
    images: ['/images/products/lampara-vigilia.png'],
    description:
      'Murano-blown amber glass. Light to read by until the fireplace finally gives up.',
    artisan: 'Beatrice the Smith',
  },
  {
    slug: 'aplique-estrella-del-norte',
    name: 'The North Star Sconce',
    category: 'hearth',
    wood: 'Wrought iron',
    dimensions: '24 × 22 × 14 cm',
    price: 140,
    currency: '€',
    images: ['/images/products/aplique-estrella-del-norte.png'],
    description:
      'Hung beside the door, welcoming guests without saying a word.',
    artisan: 'Beatrice the Smith',
  },
] as const

export const featuredProducts: readonly Product[] = products.filter(p => p.featured)

export function getProduct(slug: string): Product | undefined {
  return products.find(p => p.slug === slug)
}

export function getProductsByCategory(slug: string): readonly Product[] {
  return products.filter(p => p.category === slug)
}
