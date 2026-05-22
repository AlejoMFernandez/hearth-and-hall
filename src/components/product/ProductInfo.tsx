import type { Product } from '@/lib/types'
import WaxSealButton from '@/components/ui/WaxSealButton'

interface Props {
  product: Product
}

export default function ProductInfo({ product }: Props) {
  const { description, wood, dimensions, artisan, price, currency } = product

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 sm:py-28">
      <div className="grid gap-x-20 gap-y-16 lg:grid-cols-[1.4fr_1fr] lg:gap-y-14">
        {/* Left — narrative */}
        <div>
          <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
            The piece
          </p>
          <p className="mt-8 font-display text-[clamp(1.75rem,2.4vw,2.5rem)] italic leading-[1.25] text-wood-900">
            {description}
          </p>

          <div className="mt-12 border-l-2 border-candle-500 pl-6">
            <p className="font-body text-base italic leading-relaxed text-wood-800">
              “We do not make furniture for a season. We make it for the
              afternoon, a hundred years from now, when someone moves it across
              a room and finds it heavier than they expected.”
            </p>
            <p className="mt-4 font-accent text-[10px] uppercase tracking-[0.3em] text-wood-700">
              — {artisan}
            </p>
          </div>
        </div>

        {/* Right — price block + specifications + CTA */}
        <div className="lg:pl-10">
          {/* Price block — top of column, candle-coloured, big and dignified */}
          <div className="border-y-2 border-wood-900/20 py-12">
            <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
              Price
            </p>
            <p className="mt-5 font-display text-[clamp(3.5rem,6vw,5.5rem)] leading-none text-candle-500">
              {currency}
              {price.toLocaleString('en-US')}
            </p>
            <p className="mt-6 max-w-xs font-body text-[14px] leading-relaxed text-wood-700">
              Carved to order. Six to ten weeks from the smithy to your door.
            </p>
          </div>

          {/* CTA — generous space above, biggest visual gesture in the column */}
          <WaxSealButton note="Commissions by correspondence" className="mt-12">
            Reserve this piece
          </WaxSealButton>

          {/* Specifications — quieter, below the CTA */}
          <div className="mt-16">
            <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
              Specifications
            </p>

            <dl className="mt-8 divide-y divide-wood-900/15 border-y border-wood-900/15">
              <Row label="Material"   value={wood} />
              <Row label="Dimensions" value={dimensions} />
              <Row label="Maker"      value={artisan} />
              <Row label="Origin"     value="Workshop · Lyon" />
              <Row label="Finish"     value="Beeswax, by hand" />
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-6 py-4">
      <dt className="w-32 shrink-0 font-accent text-[10px] uppercase tracking-[0.3em] text-wood-700">
        {label}
      </dt>
      <dd className="font-body text-[15px] text-wood-900">{value}</dd>
    </div>
  )
}
