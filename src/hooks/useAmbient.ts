import { useSyncExternalStore } from 'react'
import { getState, subscribe } from '@/lib/ambient'

/**
 * React-side view of the ambient audio manager. Re-renders only when the
 * manager's state actually changes. Use this anywhere a component needs to
 * read or react to the on/playing state.
 */
export function useAmbient() {
  return useSyncExternalStore(subscribe, getState, getState)
}
