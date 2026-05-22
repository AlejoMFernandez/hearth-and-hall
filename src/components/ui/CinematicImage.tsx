import { useState, type CSSProperties, type ImgHTMLAttributes } from 'react'

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'children'> {
  src: string
  alt: string
  /** Tailwind aspect-ratio class. Defaults to portrait 4/5. */
  aspect?: string
  /** Optional caption shown faintly on the placeholder. */
  label?: string
  /** Optional className on the outer container. */
  containerClassName?: string
  /** Inline styles on the outer container — used to set view-transition-name. */
  containerStyle?: CSSProperties
}

/**
 * Image + atmospheric placeholder. While the image is missing or loading
 * we render a dark wood frame with a candle silhouette. When the real
 * photograph drops into `/public/images/...`, it fades over the placeholder.
 *
 * Use this everywhere we expect cinematographic imagery — hero, category
 * covers, product cards.
 */
export default function CinematicImage({
  src,
  alt,
  aspect = 'aspect-[4/5]',
  label,
  containerClassName = '',
  containerStyle,
  className = '',
  ...rest
}: Props) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={`relative overflow-hidden bg-iron-900 ${aspect} ${containerClassName}`}
      style={containerStyle}
    >
      <Placeholder label={label} dimmed={loaded && !failed} />

      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={[
            'absolute inset-0 size-full object-cover',
            'transition-opacity duration-700 ease-out',
            loaded ? 'opacity-100' : 'opacity-0',
            className,
          ].join(' ')}
          {...rest}
        />
      )}
    </div>
  )
}

function Placeholder({ label, dimmed }: { label?: string; dimmed: boolean }) {
  return (
    <div
      className={[
        'absolute inset-0 grid place-items-center transition-opacity duration-700',
        dimmed ? 'opacity-0' : 'opacity-100',
      ].join(' ')}
      aria-hidden
    >
      {/* faint wood-grain noise */}
      <div
        className="absolute inset-0 opacity-30 mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.35  0 0 0 0 0.24  0 0 0 0 0.12  0 0 0 0.9 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          backgroundSize: '320px 320px',
        }}
      />
      {/* warm candle halo */}
      <div className="absolute inset-0 bg-[radial-gradient(45%_55%_at_50%_55%,rgba(245,199,106,0.18),transparent_70%)]" />

      <div className="relative flex flex-col items-center gap-4 px-6 text-center">
        <CandleMark />
        {label && (
          <p className="font-display text-sm italic text-parchment-100/45">
            {label}
          </p>
        )}
      </div>
    </div>
  )
}

function CandleMark() {
  return (
    <svg
      width="38"
      height="58"
      viewBox="0 0 38 58"
      className="text-candle-400 drop-shadow-[0_0_14px_rgba(245,199,106,0.4)]"
      aria-hidden
    >
      {/* flame */}
      <path
        d="M19 0 C15 6 14 10 16 14 C17 16 19 17 19 19 C19 17 21 16 22 14 C24 10 23 6 19 0Z"
        fill="currentColor"
      />
      {/* wick */}
      <rect x="18.5" y="18" width="1" height="4" fill="#3d2914" />
      {/* candle body */}
      <rect x="14" y="22" width="10" height="30" fill="#f4ead5" opacity="0.55" />
      {/* holder */}
      <rect x="11" y="52" width="16" height="6" rx="1" fill="#3d2914" />
    </svg>
  )
}
