/* Step 5: music engine + FFT bands + beat detection.
   AudioContext is created only after a user gesture (play click).
   Chain: <audio> -> MediaElementSource (once) -> Analyser -> Gain -> out.
   Master mute lives in appStore.muted so later steps (rain, game, engine)
   can silence everything through the same switch. */
import { tracks } from '../config/tracks.js'
import { appStore } from './state.js'
import { loop } from './loop.js'
import { avatar } from './avatar.js'
import { resolveAsset } from './assets.js'

const LS_VOL = 'portfolio-music-volume'
const LS_MUTE = 'portfolio-music-muted'

let ctx = null
let el = null
let gain = null
let analyser = null
let freq = null
let index = 0
let playing = false
let volume = 0.8
let loopOff = null
let bassHistory = [] // [time, bass] pairs, ~1s window
let prevBass = 0
let switchingAt = 0
let engine = null
let lastBeatAt = 0
const beatListeners = new Set()
const stateListeners = new Set()
let cached = null

try {
  const v = parseFloat(localStorage.getItem(LS_VOL))
  if (Number.isFinite(v)) volume = Math.min(1, Math.max(0, v))
  if (localStorage.getItem(LS_MUTE) === '1') appStore.set({ muted: true })
} catch { /* private mode */ }

function snapshot() {
  return {
    playing,
    index,
    track: tracks[index] || null,
    volume,
    muted: appStore.get().muted,
    ready: !!ctx,
  }
}
function emit() {
  cached = snapshot()
  stateListeners.forEach((fn) => fn(cached))
}
cached = snapshot()

function ensureGraph() {
  if (ctx) return true
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC || !tracks.length) return false
  ctx = new AC()
  el = new Audio()
  el.crossOrigin = 'anonymous'
  el.preload = 'auto'
  resolveAsset(tracks[index].src).then((u) => { if (el) el.src = u }).catch(() => {})
  el.addEventListener('ended', () => { if (performance.now() - switchingAt > 800) audio.next(true) })
  el.addEventListener('error', () => { playing = false; appStore.set({ musicOn: false }); emit() })
  const source = ctx.createMediaElementSource(el) // once per element
  gain = ctx.createGain()
  analyser = ctx.createAnalyser()
  analyser.fftSize = 512
  analyser.smoothingTimeConstant = 0.8
  freq = new Uint8Array(analyser.frequencyBinCount)
  /* analyser before gain: visuals keep dancing while muted/at low volume */
  source.connect(analyser)
  analyser.connect(gain)
  gain.connect(ctx.destination)
  applyGain()
  loopOff = loop.add(tick)
  return true
}

function applyGain() {
  if (gain && ctx) {
    const target = appStore.get().muted ? 0 : volume
    gain.gain.setTargetAtTime(target, ctx.currentTime, 0.03)
  }
}

const avg = (from, to) => {
  let s = 0
  for (let i = from; i < to; i++) s += freq[i]
  return s / Math.max(1, to - from) / 255
}

/* FFT -> bands (EMA) + beat detect; runs on the shared core loop,
   which pauses on hidden tabs, so visuals freeze there too. */
function tick() {
  if (!analyser || !playing) {
    audio.bands.bass *= 0.9; audio.bands.mid *= 0.9; audio.bands.treble *= 0.9
    return
  }
  analyser.getByteFrequencyData(freq)
  const bass = avg(1, 9)        // ~20-180Hz kick zone
  const mid = avg(9, 90)
  const treble = avg(90, 220)
  const b = audio.bands
  b.bass += (bass - b.bass) * 0.55
  b.mid += (mid - b.mid) * 0.4
  b.treble += (treble - b.treble) * 0.4

  const now = performance.now() / 1000
  bassHistory.push([now, bass])
  while (bassHistory.length && now - bassHistory[0][0] > 1) bassHistory.shift()
  const rolling = bassHistory.reduce((a, v) => a + v[1], 0) / Math.max(1, bassHistory.length)
  const flux = bass - prevBass
  prevBass = bass
  if (bass > 0.42 && (bass > rolling * 1.12 || flux > 0.07) && now - lastBeatAt > 0.24) {
    lastBeatAt = now
    const strength = Math.min(1.4, bass / Math.max(0.2, rolling))
    beatListeners.forEach((fn) => fn(strength))
    avatar.beat(strength) // dance bob locks to the kick
  }
}

export const audio = {
  ready: false,
  bands: { bass: 0, mid: 0, treble: 0 },
  getState: () => cached,
  subscribe(fn) { stateListeners.add(fn); return () => stateListeners.delete(fn) },
  onBeat(fn) { beatListeners.add(fn); return () => beatListeners.delete(fn) },
  /* normalized FFT slice for the EQ ring / bars */
  freqBins(count = 28) {
    if (!freq || !playing) return new Array(count).fill(0)
    const out = new Array(count)
    for (let i = 0; i < count; i++) {
      const bin = 1 + Math.floor(Math.pow(i / count, 1.6) * 180)
      out[i] = freq[Math.min(bin, freq.length - 1)] / 255
    }
    return out
  },
  async init() { /* graph is built lazily on first play() gesture */ },
  async play() {
    if (!ensureGraph()) return false
    audio.ready = true
    try { await ctx.resume() } catch { /* iOS */ }
    try {
      await el.play()
      playing = true
    } catch {
      playing = false // autoplay blocked: stay paused, no error
    }
    appStore.set({ musicOn: playing })
    emit()
    return playing
  },
  pause() {
    el?.pause()
    playing = false
    appStore.set({ musicOn: false })
    emit()
  },
  toggle() { return playing ? (audio.pause(), false) : audio.play() },
  async next(auto = false) {
    index = (index + 1) % tracks.length
    switchingAt = performance.now()
    if (el) { const t = tracks[index].src; resolveAsset(t).then((u) => { if (el) el.src = u }).catch(() => {}) }
    emit()
    if (playing || auto) return audio.play()
  },
  async prev() {
    index = (index - 1 + tracks.length) % tracks.length
    switchingAt = performance.now()
    if (el) { const t = tracks[index].src; resolveAsset(t).then((u) => { if (el) el.src = u }).catch(() => {}) }
    emit()
    if (playing) return audio.play()
  },
  setVolume(v) {
    volume = Math.min(1, Math.max(0, v))
    try { localStorage.setItem(LS_VOL, String(volume)) } catch { /* noop */ }
    applyGain()
    emit()
  },
  setMuted(muted) {
    appStore.set({ muted })
    try { localStorage.setItem(LS_MUTE, muted ? '1' : '0') } catch { /* noop */ }
    applyGain()
    emit()
  },
  /* Step 6: synthesized thunder rumble. Only when the context exists
     (user already played music) and master mute is off. */
  thunder() {
    if (!ctx || appStore.get().muted) return false
    try {
      const dur = 2.4
      const buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      let last = 0
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1
        last = (last + 0.02 * white) / 1.02 // brown-ish rumble
        data[i] = last * 3.2 * Math.pow(1 - i / data.length, 1.6)
      }
      const src = ctx.createBufferSource()
      src.buffer = buffer
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(420, ctx.currentTime)
      filter.frequency.exponentialRampToValueAtTime(70, ctx.currentTime + dur)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, ctx.currentTime)
      g.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + 0.12)
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur)
      src.connect(filter); filter.connect(g); g.connect(ctx.destination)
      src.start()
      return true
    } catch { return false }
  },
  /* Step 8: engine hum — saw + sub osc through lowpass. Starts only from
     the Drive click gesture; master mute silences it like everything. */
  engineStart() {
    if (!ensureGraph() || engine) return !!engine
    try {
      ctx.resume?.()
      const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = 55
      const sub = ctx.createOscillator(); sub.type = 'sine'; sub.frequency.value = 28
      const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 420; filter.Q.value = 2
      const g = ctx.createGain(); g.gain.value = 0
      osc.connect(filter); sub.connect(filter); filter.connect(g); g.connect(ctx.destination)
      osc.start(); sub.start()
      engine = { osc, sub, filter, g }
      return true
    } catch { return false }
  },
  engineUpdate(speed01, throttle) {
    if (!engine || !ctx) return
    const t = ctx.currentTime
    const rpm = 55 + speed01 * 165 + Math.abs(throttle) * 22
    engine.osc.frequency.setTargetAtTime(rpm, t, 0.06)
    engine.sub.frequency.setTargetAtTime(rpm / 2, t, 0.06)
    engine.filter.frequency.setTargetAtTime(380 + speed01 * 900, t, 0.08)
    const target = appStore.get().muted ? 0 : 0.028 + speed01 * 0.05 + Math.abs(throttle) * 0.012
    engine.g.gain.setTargetAtTime(target, t, 0.09)
  },
  engineStop() {
    if (!engine || !ctx) { engine = null; return }
    const e = engine; engine = null
    try {
      e.g.gain.setTargetAtTime(0, ctx.currentTime, 0.05)
      setTimeout(() => { try { e.osc.stop(); e.sub.stop() } catch { /* noop */ } }, 220)
    } catch { /* noop */ }
  },
  dispose() {
    loopOff?.()
    el?.pause()
    ctx?.close?.()
    ctx = null; el = null; gain = null; analyser = null
    playing = false
    emit()
  },
}
if (typeof window !== 'undefined') window.__portfolioAudio = audio // test/debug hook
export default audio
