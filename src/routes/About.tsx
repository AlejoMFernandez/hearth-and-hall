import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import CinematicImage from '@/components/ui/CinematicImage'
import WaxSealButton from '@/components/ui/WaxSealButton'

const ARTISANS = [
  {
    name: 'Thomas the Carpenter',
    role: 'Master of chairs and trunks',
    bio: "Trained in his father's workshop in Lyon. Signs every piece in graphite on the underside of the seat.",
    portrait: '/images/about/thomas.png',
  },
  {
    name: 'Inez the Joiner',
    role: 'Tables, benches, settles',
    bio: 'Came to the workshop with a single mortise chisel and a notebook full of medieval table joins. She still uses both.',
    portrait: '/images/about/inez.png',
  },
  {
    name: 'Matthias the Sawyer',
    role: 'Selects and dresses the timber',
    bio: 'Spends half the year in the Galician chestnut forests, choosing the trees that will become next season&apos;s tables.',
    portrait: '/images/about/matthias.png',
  },
  {
    name: 'Beatrice the Smith',
    role: 'Iron hinges, locks and candelabra',
    bio: 'Runs the forge at the back of the workshop. Each hinge is hammered cold after annealing, so it keeps the marks of the work.',
    portrait: '/images/about/beatrice.png',
  },
] as const

const MATERIALS = [
  {
    label: 'French oak',
    note: 'Aged for a minimum of three winters in the open air before any tool touches it.',
  },
  {
    label: 'Galician chestnut',
    note: 'Felled in late autumn, when the sap is lowest and the grain pulls tight.',
  },
  {
    label: 'Black walnut',
    note: 'Smoked with pine cones for ten days. Used for the seats that need to take a body for hours.',
  },
  {
    label: 'Hand-forged iron',
    note: 'Beaten on the anvil while the metal is still cold from the quench. No machine pressing.',
  },
  {
    label: 'Raw linen',
    note: 'Woven in Bruges from flax grown along the Lys. Beeswax-treated against the moths.',
  },
  {
    label: 'Beeswax + pine resin finish',
    note: 'No varnish, no lacquer. Re-applied yearly by hand. The wood keeps breathing.',
  },
] as const

export default function About() {
  const heroRef = useRef<HTMLElement>(null)
  const heroBgRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Hero entry
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.2 } })
      tl.from('.about-eyebrow', { opacity: 0, y: 14, duration: 0.9 })
        .from('.about-title',   { opacity: 0, y: 36 }, '-=0.6')
        .from('.about-lead',    { opacity: 0, y: 20 }, '-=0.75')

      // Hero parallax + soft scale-in
      gsap.from(heroBgRef.current, {
        scale: 1.06, duration: 2.2, ease: 'power2.out',
      })
      gsap.fromTo(
        heroBgRef.current,
        { yPercent: -5 },
        {
          yPercent: 12, ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      // Reveal-on-scroll for body sections
      const reveal = (selector: string, y = 30) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach(el => {
          gsap.from(el, {
            opacity: 0, y, duration: 1.0, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          })
        })
      }
      reveal('.about-section')
      reveal('.about-artisan', 40)
      reveal('.about-material', 24)
    })
  })

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative isolate min-h-[78svh] overflow-hidden">
        <div
          ref={heroBgRef}
          className="absolute inset-0 -z-10 scale-[1.08] will-change-transform"
        >
          <CinematicImage
            src="/images/about/workshop-wide.png"
            alt="The workshop interior at dusk."
            aspect=""
            label="Workshop interior"
            containerClassName="size-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-iron-900/85 via-iron-900/30 to-iron-900/20" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-iron-900/55 via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[78svh] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-24 text-parchment-100 sm:px-8 sm:pb-20 sm:pt-32">
          <p className="about-eyebrow font-accent text-[11px] uppercase tracking-[0.36em] text-candle-400">
            The workshop · Anno MMXXVI
          </p>
          <h1 className="about-title headline-cinematic mt-6 max-w-[22ch] font-display text-[clamp(3rem,7vw,6.5rem)] font-medium leading-[0.95] tracking-tight">
            A barn full of <span className="italic text-candle-400">tools, smoke and slow afternoons</span>.
          </h1>
          <p className="about-lead mt-8 max-w-2xl font-display text-xl italic leading-snug text-parchment-200 sm:text-2xl">
            We are four hands and a fire. We do not make furniture for a season.
            We make it for the afternoon, a hundred years from now, when someone
            moves it across a room and finds it heavier than they expected.
          </p>
        </div>
      </section>

      {/* The story */}
      <section className="about-section mx-auto max-w-[1100px] px-6 py-20 sm:px-8 sm:py-32">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_2fr]">
          <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
            How it began
          </p>
          <div className="space-y-7 font-body text-[17px] leading-[1.7] text-wood-800 sm:text-lg">
            <p>
              Hearth &amp; Hall began in 2019 in a converted barn outside Lyon,
              fitted out with the kind of tools you can hand down to a grandchild.
              The first piece we sold was a single chair: oak, smoked over pine,
              signed in graphite under the seat. It still sits in the same kitchen,
              against the same wall, ten years later. We took that as instruction.
            </p>
            <p>
              The workshop kept the same rules: nothing leaves until it has slept
              one full winter in the barn. Each piece is signed and dated by its
              maker. No CNC, no veneer, no flat-pack. Joins are mortise and tenon,
              dovetail, or wedged tusk. Finishes are beeswax and pine resin,
              re-applied by hand each spring.
            </p>
            <p>
              We send pieces in slow trucks across France and into northern Spain.
              Internationally on request, by sea where possible — they were built
              for long journeys.
            </p>
          </div>
        </div>
      </section>

      {/* The four hands */}
      <section className="about-section border-t border-wood-900/10 bg-parchment-200/35">
        <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-8 sm:py-28">
          <header className="mb-14 max-w-[36ch] sm:mb-20">
            <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
              The four hands
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.05] text-wood-900">
              Every piece is signed by the maker. We are four.
            </h2>
          </header>

          <div className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {ARTISANS.map((a, i) => (
              <article key={a.name} className="about-artisan">
                <CinematicImage
                  src={a.portrait}
                  alt={a.name}
                  aspect="aspect-[3/4]"
                  label={a.name}
                />
                <p className="mt-5 font-accent text-[10px] uppercase tracking-[0.3em] text-wood-700">
                  №&nbsp;{String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight text-wood-900">
                  {a.name}
                </h3>
                <p className="mt-2 font-display text-base italic text-wood-700">
                  {a.role}
                </p>
                <p className="mt-4 font-body text-[14px] leading-relaxed text-wood-800">
                  {a.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The materials */}
      <section className="about-section mx-auto max-w-[1440px] px-6 py-20 sm:px-8 sm:py-32">
        <header className="mb-14 max-w-[40ch] sm:mb-20">
          <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
            The materials
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.05] text-wood-900">
            Six things, chosen slowly.
          </h2>
        </header>

        <ul className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-16 lg:grid-cols-3">
          {MATERIALS.map((m, i) => (
            <li key={m.label} className="about-material border-t border-wood-900/15 pt-6">
              <p className="font-accent text-[10px] uppercase tracking-[0.3em] text-wood-700">
                №&nbsp;{String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 font-display text-2xl text-wood-900">{m.label}</h3>
              <p className="mt-3 font-body text-[15px] leading-relaxed text-wood-800">
                {m.note}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA — commissions */}
      <section className="about-section border-t border-wood-900/10 bg-parchment-50/60">
        <div className="mx-auto flex max-w-[1100px] flex-col items-start gap-10 px-6 py-20 sm:px-8 sm:py-28 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
              Commissions
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] text-wood-900">
              Tell us about the room and the table you wish was already in it.
            </h2>
            <p className="mt-6 max-w-xl font-body text-[16px] leading-relaxed text-wood-800">
              We accept four commissions per season. The maker comes to your home
              before the first cut. Letters by correspondence — replies arrive
              within a week, by paper if you ask for it.
            </p>
          </div>

          <WaxSealButton note="By correspondence" className="shrink-0">
            Write to the workshop
          </WaxSealButton>
        </div>
      </section>
    </>
  )
}
