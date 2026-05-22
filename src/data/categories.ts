import type { Category } from '@/lib/types'

export const categories: readonly Category[] = [
  {
    slug: 'thrones',
    name: 'Throne Room',
    tagline: 'Seats for the head of the table.',
    description:
      'Carved chairs and settles built for long councils and longer meals. Mortise-and-tenon frames, no screws and no apologies.',
    image: '/images/categories/thrones.png',
  },
  {
    slug: 'banquet-hall',
    name: 'Banquet Hall',
    tagline: 'Tables that hold a season of meals.',
    description:
      'Refectory tables and trestles whose surfaces are scarred only by use — a quiet map of every supper they have held.',
    image: '/images/categories/banquet-hall.png',
  },
  {
    slug: 'workshop',
    name: 'Workshop',
    tagline: 'Chests, coffers and trunks.',
    description:
      'Iron-bound oak meant to outlive its first three owners. Hand-forged hinges, dovetailed corners, beeswax finish.',
    image: '/images/categories/workshop.png',
  },
  {
    slug: 'hearth',
    name: 'Hearth',
    tagline: 'Lanterns, candelabra, sconces.',
    description:
      'Light hammered into shape on the forge in the back room. Beeswax candles included; matches are not.',
    image: '/images/categories/hearth.png',
  },
] as const

export function getCategory(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug)
}
