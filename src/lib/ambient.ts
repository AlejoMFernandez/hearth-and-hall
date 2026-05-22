/**
 * Ambient audio manager. Lives outside React as a module-scoped singleton —
 * the audio elements need to survive route changes and re-renders, and the
 * fade timing needs to run on requestAnimationFrame, not React's scheduler.
 *
 * React talks to this module through `useAmbient()` (a thin
 * useSyncExternalStore hook). UI components dispatch by calling the
 * exported functions; they all return either void or a Promise so we don't
 * couple them to any React API.
 *
 * Two tracks play simultaneously while the user has the ambient toggle ON:
 * a distant tavern crowd at a low volume, and a hearth-crackling fire at a
 * medium volume. Both loop. Files live in /public/audio/.
 */

export type TrackId = 'tavern' | 'fire'

interface TrackConfig {
  id: TrackId
  label: string
  src: string
  /** Target loudness when the master toggle is ON, in [0, 1]. */
  volume: number
}

export const TRACKS: readonly TrackConfig[] = [
  { id: 'tavern', label: 'Distant tavern',   src: '/audio/tavern.mp3', volume: 0.22 },
  { id: 'fire',   label: 'Hearth crackling', src: '/audio/fire.mp3',   volume: 0.45 },
] as const

interface State {
  /** Whether the user has the ambient layer turned ON. */
  isOn: boolean
  /**
   * Whether an actual `<audio>.play()` succeeded at least once. Useful to
   * distinguish "user wants sound but autoplay was blocked" from "playing
   * normally". The UI can use this to nudge an extra interaction.
   */
  isPlaying: boolean
}

let state: State = { isOn: false, isPlaying: false }
const audios = new Map<TrackId, HTMLAudioElement>()
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach(l => l())
}

function update(partial: Partial<State>) {
  state = { ...state, ...partial }
  notify()
}

function ensureAudio(track: TrackConfig): HTMLAudioElement {
  let a = audios.get(track.id)
  if (!a) {
    a = new Audio(track.src)
    a.loop = true
    a.preload = 'auto'
    a.volume = 0
    audios.set(track.id, a)
  }
  return a
}

/** Smooth linear volume change over `duration` ms. */
function fadeTo(audio: HTMLAudioElement, target: number, duration = 900): Promise<void> {
  const start = audio.volume
  const startTime = performance.now()
  return new Promise<void>(resolve => {
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration)
      audio.volume = start + (target - start) * t
      if (t < 1) requestAnimationFrame(tick)
      else resolve()
    }
    requestAnimationFrame(tick)
  })
}

/** User-facing toggle. Safe to call at any time. */
export async function toggleAmbient(): Promise<void> {
  if (state.isOn) {
    // Fade everything down, then pause to free decoder + bandwidth.
    update({ isOn: false })
    await Promise.all(
      TRACKS.map(t => {
        const a = audios.get(t.id)
        if (!a) return Promise.resolve()
        return fadeTo(a, 0, 600).then(() => a.pause())
      }),
    )
    update({ isPlaying: false })
    return
  }

  // Turning ON. We optimistically flip the state so the UI updates
  // immediately, then attempt to play. If autoplay is blocked or files are
  // missing, we leave isOn true but isPlaying false so the UI can hint at
  // the issue.
  update({ isOn: true })

  let anyPlayed = false
  await Promise.all(
    TRACKS.map(async track => {
      const a = ensureAudio(track)
      a.volume = 0
      try {
        await a.play()
        anyPlayed = true
        // Fire and forget the fade — we don't await all of them, otherwise
        // the second track waits for the first.
        void fadeTo(a, track.volume)
      } catch (err) {
        // Autoplay blocked, or 404 on the audio file. Don't crash, just log.
        console.warn(`[ambient] could not start ${track.id}:`, err)
      }
    }),
  )

  if (anyPlayed) update({ isPlaying: true })
}

/** Read the current state (for useSyncExternalStore). */
export function getState(): State {
  return state
}

/** Subscribe to state changes. Returns an unsubscribe function. */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
