import { useSyncExternalStore } from 'react'

/* Tiny framework-agnostic store: get / set / subscribe (+ React hook). */
export function createStore(initial) {
  let state = { ...initial }
  const subs = new Set()
  return {
    get: () => state,
    set(patch) {
      const next = typeof patch === 'function' ? patch(state) : patch
      if (!next) return state
      state = { ...state, ...next }
      subs.forEach((fn) => fn(state))
      return state
    },
    subscribe(fn) {
      subs.add(fn)
      return () => subs.delete(fn)
    },
  }
}

/* Global app state (Step 0.2). Later steps read/write this, nothing else. */
const initialWeather = (() => {
  try {
    const w = new URLSearchParams(location.search).get('weather')
    return ['rain', 'snow', 'sunset', 'night'].includes(w) ? w : 'clear'
  } catch { return 'clear' }
})()
export const appStore = createStore({
  mode: 'explore', // 'explore' | 'game' | 'drive'
  weather: initialWeather, // 'clear' | 'rain' | 'snow' | 'sunset' | 'night'
  musicOn: false,
  muted: false,
})

export function useAppState(selector = (s) => s) {
  return useSyncExternalStore(appStore.subscribe, () => selector(appStore.get()))
}
