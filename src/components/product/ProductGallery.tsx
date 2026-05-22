import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import CinematicImage from '@/components/ui/CinematicImage'

interface Props {
  images: string[]
  alt: string
}

/**
 * A stacked editorial gallery: each image gets a y-translate parallax tied
 * to its own scroll position, with a slight scale-in as it enters. Images
 * alternate alignment (left / right / centered) so the column reads as a
 * spread rather than a column of identical blocks. Only renders if there is
 * more than one image — the single hero image is shown by ProductHero.
 */
export default function ProductGallery({ images, alt }: Props) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-gallery-item]', ref.current!)
        items.forEach(item => {
          gsap.fromTo(
            item.querySelector('[data-gallery-img]'),
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )

          gsap.from(item, {
            opacity: 0,
            y: 60,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
            },
          })
        })
      })
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      className="mx-auto max-w-[1440px] px-6 pb-16 sm:px-8 sm:pb-24"
      aria-label="Gallery"
    >
      <p className="mb-10 font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700 sm:mb-16">
        From other angles
      </p>

      <div className="space-y-20 sm:space-y-32">
        {images.map((src, i) => {
          const align =
            i % 3 === 0 ? 'lg:ml-0 lg:mr-auto lg:max-w-[68%]'
            : i % 3 === 1 ? 'lg:ml-auto lg:mr-0 lg:max-w-[58%]'
            : 'lg:mx-auto lg:max-w-[78%]'

          return (
            <figure
              key={src + i}
              data-gallery-item
              className={`relative overflow-hidden ${align}`}
            >
              <div data-gallery-img className="scale-[1.18] will-change-transform">
                <CinematicImage
                  src={src}
                  alt={`${alt} — view ${i + 2}`}
                  aspect={i % 2 === 0 ? 'aspect-[4/5]' : 'aspect-[3/2]'}
                  label={`${alt} · detail ${i + 2}`}
                  containerClassName="size-full"
                />
              </div>
            </figure>
          )
        })}
      </div>
    </section>
  )
}
