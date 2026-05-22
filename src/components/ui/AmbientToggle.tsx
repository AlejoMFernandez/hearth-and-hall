import { useAmbient } from '@/hooks/useAmbient'
import { toggleAmbient } from '@/lib/ambient'

/**
 * Floating circular button at the bottom-left of the viewport. Toggles the
 * ambient audio layer (tavern + hearth) with a soft fade. The icon swaps
 * between a horn radiating two arcs of sound (ON) and a horn with a
 * diagonal slash (OFF).
 *
 * Sits in the global overlay layer (z-80) so it stays accessible across all
 * routes. Hidden by the page shutters during route transitions because the
 * shutters live at z-60+ — that's intentional.
 */
export default function AmbientToggle() {
  const { isOn, isPlaying } = useAmbient()
  const showStalled = isOn && !isPlaying

  return (
    <button
      type="button"
      onClick={() => void toggleAmbient()}
      aria-label={isOn ? 'Mute ambient sound' : 'Play ambient sound'}
      aria-pressed={isOn}
      title={
        showStalled
          ? 'Click again to start ambient sound'
          : isOn
            ? 'Ambient sound playing — tavern and hearth'
            : 'Ambient sound off'
      }
      className={[
        'group fixed bottom-6 left-6 z-[80]',
        'grid size-12 place-items-center rounded-full',
        'border bg-parchment-100/70 backdrop-blur-md',
        'transition-all duration-300 ease-out',
        'hover:bg-parchment-100/90 hover:shadow-candle',
        'active:scale-95',
        isOn
          ? 'border-candle-500 text-candle-500'
          : 'border-wood-900/30 text-wood-800',
      ].join(' ')}
    >
      <Horn on={isOn} />

      {/* Tiny eyebrow label */}
      <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap font-accent text-[9px] uppercase tracking-[0.32em] text-wood-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {isOn ? 'silence' : 'ambient'}
      </span>

      {/* Subtle pulse ring while audio is playing */}
      {isPlaying && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full border border-candle-500/40 animate-[hh-ambient-pulse_2.4s_ease-in-out_infinite]"
        />
      )}
    </button>
  )
}

function Horn({ on }: { on: boolean }) {
  // A stylised drinking-horn-meets-bell. Two arcs to the right represent
  // sound waves when ON; a diagonal slash overlays them when OFF.
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* horn / speaker body */}
      <path d="M4 9.5 L4 14.5 L8 14.5 L13 18.5 L13 5.5 L8 9.5 Z" fill="currentColor" stroke="none" />

      {/* sound arcs (visible only when on) */}
      <path
        d="M16.2 8.5 C 17.6 10 17.6 14 16.2 15.5"
        opacity={on ? 1 : 0.25}
        className="transition-opacity duration-300"
      />
      <path
        d="M18.6 6.5 C 21 8.5 21 15.5 18.6 17.5"
        opacity={on ? 1 : 0.25}
        className="transition-opacity duration-300"
      />

      {/* diagonal slash (visible only when off) */}
      <path
        d="M3 3 L21 21"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity={on ? 0 : 1}
        className="transition-opacity duration-300"
      />
    </svg>
  )
}
