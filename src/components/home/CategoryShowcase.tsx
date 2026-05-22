import { Link } from 'react-router-dom'
import { categories } from '@/data/categories'
import CinematicImage from '@/components/ui/CinematicImage'

export default function CategoryShowcase() {
  return (
    <section className="relative mx-auto max-w-[1440px] px-6 py-20 sm:px-8 sm:py-32">
      <header className="flex items-end justify-between gap-10 border-b border-wood-900/15 pb-10">
        <div>
          <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
            The Four Halls
          </p>
          <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] text-wood-900">
            Each room of the castle, its own answer.
          </h2>
        </div>
        <Link
          to="/about"
          className="hidden font-accent text-[10px] uppercase tracking-[0.32em] text-wood-700 transition-colors duration-300 hover:text-candle-500 md:inline-block"
        >
          About the maker →
        </Link>
      </header>

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat, i) => (
          <Link
            key={cat.slug}
            to={`/category/${cat.slug}`}
            className="group relative block"
          >
            <CinematicImage
              src={cat.image}
              alt={`${cat.name} — ${cat.tagline}`}
              aspect="aspect-[3/4]"
              label={cat.name}
              containerClassName="transition-shadow duration-700 group-hover:shadow-candle"
              className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
            />

            {/* Warm hover glow over the image */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_60%,rgba(245,199,106,0)_0%,rgba(245,199,106,0)_100%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-hover:bg-[radial-gradient(60%_60%_at_50%_60%,rgba(245,199,106,0.22),transparent_70%)]" />

            {/* Bottom gradient + label */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-iron-900/85 via-iron-900/40 to-transparent pt-24 pb-7 px-6">
              <p className="font-accent text-[10px] uppercase tracking-[0.3em] text-candle-400">
                Hall {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="headline-cinematic mt-2 font-display text-3xl leading-tight text-parchment-100 transition-transform duration-500 group-hover:-translate-y-0.5">
                {cat.name}
              </h3>
              <p className="mt-1 font-body text-sm italic text-parchment-200/85">
                {cat.tagline}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
