import HeroCinematic from '@/components/home/HeroCinematic'
import CategoryShowcase from '@/components/home/CategoryShowcase'
import FeaturedProducts from '@/components/home/FeaturedProducts'

export default function Home() {
  return (
    <>
      <HeroCinematic />
      <CategoryShowcase />
      <Manifesto />
      <FeaturedProducts />
    </>
  )
}

function Manifesto() {
  return (
    <section className="border-y border-wood-900/10 bg-parchment-200/40">
      <div className="mx-auto max-w-[1100px] px-6 py-20 text-center sm:px-8 sm:py-32">
        <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
          Manifesto
        </p>
        <p className="mt-10 font-display text-[clamp(2rem,4vw,3.5rem)] italic leading-[1.15] text-wood-900">
          “A house is built of timber, but a home is built of habits — the
          chair you fall into, the table you carve your initials under, the
          candle that warms the night reading.”
        </p>
        <p className="mt-8 font-accent text-[10px] uppercase tracking-[0.3em] text-wood-700">
          — Thomas the Carpenter
        </p>
      </div>
    </section>
  )
}
