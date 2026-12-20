import { useSyncExternalStore } from 'react'
import { createStore } from './state.js'
import { loop } from './loop.js'

/* Adaptive quality (Step 0.2): low-end detection, DPR cap, particle
   multiplier, bloom flag, and an FPS governor that degrades in order:
   particles first, then bloom off. */
function detect() {
  if (typeof window === 'undefined') return { lowEnd: false, mobile: false }
  const mobile = matchMedia('(pointer: coarse)').matches || innerWidth < 820
  const lowEnd =
    mobile ||
    (navigator.hardwareConcurrency || 8) <= 4 ||
    (navigator.deviceMemory || 8) <= 4
  return { lowEnd, mobile }
}

const { lowEnd, mobile } = detect()
export const qualityStore = createStore({
  lowEnd,
  mobile,
  dprCap: mobile ? 1.5 : 2,
  particleMultiplier: lowEnd ? 0.55 : 1,
  bloom: !lowEnd,
  degradeLevel: 0, // 0 full, 1 particles cut, 2 bloom off
  fps: 0,
})

export const quality = {
  get: qualityStore.get,
  subscribe: qualityStore.subscribe,
}
export function useQuality(selector = (s) => s) {
  return useSyncExternalStore(qualityStore.subscribe, () => selector(qualityStore.get()))
}

let governorOff = null
export function startQualityGovernor() {
  if (governorOff) return governorOff
  let frames = 0
  let elapsed = 0
  let slowWindows = 0
  governorOff = loop.add((dt) => {
    frames += 1
    elapsed += dt
    if (elapsed < 2) return
    const fps = frames / elapsed
    frames = 0
    elapsed = 0
    const q = qualityStore.get()
    qualityStore.set({ fps: Math.round(fps) })
    if (fps >= 40) { slowWindows = 0; return }
    slowWindows += 1
    if (q.degradeLevel === 0) {
      qualityStore.set({ degradeLevel: 1, particleMultiplier: q.particleMultiplier * 0.5 })
    } else if (q.degradeLevel === 1 && slowWindows >= 2) {
      qualityStore.set({ degradeLevel: 2, bloom: false, particleMultiplier: q.particleMultiplier * 0.6 })
    }
  })
  return () => { governorOff?.(); governorOff = null }
}
