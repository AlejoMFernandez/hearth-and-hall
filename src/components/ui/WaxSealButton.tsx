import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  /**
   * A note in Cormorant italic above the button — e.g. "Commissions by
   * correspondence". Reads as the editorial micro-copy preceding the CTA.
   */
  note?: string
}

/**
 * The wax-seal CTA. Reads like a sealed letter sitting on the desk:
 *
 *   - A burgundy seal disc on the left, with the H&H monogram embossed.
 *   - Cinzel uppercase label on the right, with a tiny arrow that slides in
 *     and shifts on hover.
 *   - On hover the whole pill lifts a few pixels with a warm shadow underneath
 *     and the seal scales up imperceptibly — like picking up the letter.
 *   - On press it settles back down (translate-y + small scale).
 *
 * The optional `note` above is set in Cormorant italic to feel handwritten,
 * with generous separation from the button so it never reads as glued on.
 */
export default function WaxSealButton({
  children,
  note,
  className = '',
  ...rest
}: Props) {
  return (
    <div className={className}>
      {note && (
        <p className="mb-9 font-display italic text-[15px] leading-relaxed text-wood-700">
          {note}
        </p>
      )}

      <button
        type="button"
        {...rest}
        className="group relative inline-flex items-center gap-5 rounded-full border-2 border-wood-900/85 bg-parchment-50 py-2.5 pl-3 pr-9 transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-wood-900 hover:bg-wood-900 hover:shadow-[0_14px_36px_-12px_rgba(61,41,20,0.55)] active:translate-y-0 active:scale-[0.985] active:duration-150"
      >
        <Seal />

        <span className="relative flex items-center gap-3">
          <span className="font-accent text-[12px] uppercase tracking-[0.34em] text-wood-900 transition-colors duration-300 group-hover:text-parchment-100">
            {children}
          </span>
          <Arrow />
        </span>
      </button>
    </div>
  )
}

function Seal() {
  return (
    <span className="relative inline-grid size-14 place-items-center transition-transform duration-500 ease-out group-hover:scale-110">
      {/* Wax disc */}
      <svg
        viewBox="0 0 56 56"
        className="absolute inset-0 size-full text-burgundy drop-shadow-[0_4px_10px_rgba(107,42,42,0.45)]"
        aria-hidden
      >
        <circle cx="28" cy="28" r="26" fill="currentColor" />
        {/* Outer thin ring (parchment) */}
        <circle
          cx="28" cy="28" r="22"
          fill="none"
          stroke="rgba(244,234,213,0.32)"
          strokeWidth="0.7"
        />
        {/* Subtle inner specular highlight, top-left */}
        <ellipse
          cx="20" cy="20" rx="6" ry="3.5"
          fill="rgba(244,234,213,0.22)"
        />
      </svg>
      {/* Monogram */}
      <span className="relative font-display italic text-[1.15rem] font-medium text-parchment-100">
        H<span className="amp">&amp;</span>H
      </span>
    </span>
  )
}

function Arrow() {
  return (
    <svg
      width="22"
      height="10"
      viewBox="0 0 22 10"
      fill="none"
      className="text-wood-900 transition-all duration-500 ease-out group-hover:translate-x-1 group-hover:text-parchment-100"
      aria-hidden
    >
      <path
        d="M0 5 H 20 M 15 1 L 20 5 L 15 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
