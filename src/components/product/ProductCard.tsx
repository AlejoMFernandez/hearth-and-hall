import { Link } from 'react-router-dom'
import type { Product } from '@/lib/types'
import CinematicImage from '@/components/ui/CinematicImage'

interface Props {
  product: Product
  index?: number
}

/**
 * Editorial product card. The text sits on top of the image with a soft
 * dark gradient anchored at the bottom — parchment-coloured name, candle
 * accents for the wood label and price. The image scales gently on hover
 * and a warm candle glow seeps in across the bottom third.
 */
export default function ProductCard({ product, index }: Props) {
  const { slug, name, wood, price, currency, images } = product
  return (
    <Link to={`/products/${slug}`} className="group block">
      <div className="relative overflow-hidden">
        <CinematicImage
          src={images[0]}
          alt={name}
          aspect="aspect-[4/5]"
          label={name}
          containerClassName="transition-shadow duration-700 group-hover:shadow-candle"
          className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />

        {/* Warm candle glow on hover */}
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[radial-gradient(60%_60%_at_50%_60%,rgba(245,199,106,0.20),transparent_70%)]" />

        {/* Bottom gradient ramp so the text always reads. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-iron-900/90 via-iron-900/50 to-transparent" />

        {/* Inventory mark — top-left */}
        {typeof index === 'number' && (
          <span className="absolute left-4 top-4 font-accent text-[10px] uppercase tracking-[0.3em] text-parchment-100/80">
            №&nbsp;{String(index + 1).padStart(2, '0')}
          </span>
        )}

        {/* Editorial label — bottom of card, on top of the image */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <h3 className="font-display text-[1.6rem] leading-[1.05] text-white transition-transform duration-500 group-hover:-translate-y-0.5 sm:text-3xl">
            {name}
          </h3>
          <div className="mt-3 flex items-baseline justify-between gap-4">
            <p className="font-accent text-[10px] uppercase tracking-[0.28em] text-white/70">
              {wood}
            </p>
            <p className="font-display text-lg text-candle-400">
              {currency}
              {price.toLocaleString('en-US')}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}
