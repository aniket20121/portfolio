/* Step 4: avatar action controller + speech + beat hook (Step 5).
   One-shots return to idle; queue holds at most 1 (spam-click safe).
   Dance loops until stopped. */
import { ACTION_DURATIONS, RANDOM_IDLE_ACTIONS } from './avatarPose.js'
import { content } from '../config/content.js'

const now = () => performance.now() / 1000
export const reducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

let current = null // { name, start, duration, loop }
let queued = null
let lastRandom = null
let voiceOn = false
let talking = false
const listeners = new Set()
const speakListeners = new Set()
const beatListeners = new Set()
let lastBeatAt = -10
let beatStrength = 0

let cachedState = { action: 'idle', dancing: false, queued: null, voiceOn: false, talking: false }
const emit = () => {
  cachedState = {
    action: current?.name ?? 'idle',
    dancing: current?.name === 'dance',
    queued,
    voiceOn,
    talking,
  }
  listeners.forEach((fn) => fn(cachedState))
}

function pickRandom() {
  const pool = RANDOM_IDLE_ACTIONS.filter((a) => a.name !== lastRandom)
  const total = pool.reduce((s, a) => s + a.weight, 0)
  let r = Math.random() * total
  for (const a of pool) {
    r -= a.weight
    if (r <= 0) { lastRandom = a.name; return a.name }
  }
  lastRandom = pool[0].name
  return pool[0].name
}

/* shuffle-bag of Hinglish lines: no repeats until all used */
let bag = []
function nextLine() {
  if (!bag.length) {
    bag = [...content.avatarLines]
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[bag[i], bag[j]] = [bag[j], bag[i]]
    }
  }
  return bag.pop()
}

export const avatar = {
  /* head position in screen px, written by Scene every frame */
  headScreen: { x: 0, y: 0, visible: false },

  getState: () => cachedState,
  subscribe(fn) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  },
  onSpeak(fn) {
    speakListeners.add(fn)
    return () => speakListeners.delete(fn)
  },

  play(name, { queue = true } = {}) {
    if (!ACTION_DURATIONS[name]) return false
    if (name === 'dance' && current?.name === 'dance') return api.stop()
    if (current && !current.loop && queue) {
      queued = name // max 1 queued; latest wins, spam never stacks
      emit()
      return true
    }
    current = { name, start: now(), duration: ACTION_DURATIONS[name], loop: name === 'dance' }
    emit()
    return true
  },
  stop() {
    current = null
    queued = null
    emit()
    return true
  },
  random() {
    return api.play(pickRandom())
  },
  /* called by Scene each frame; advances queue / ends one-shots */
  tick() {
    if (!current || current.loop) return current
    if (now() - current.start >= current.duration) {
      current = null
      if (queued) {
        const next = queued
        queued = null
        current = { name: next, start: now(), duration: ACTION_DURATIONS[next], loop: next === 'dance' }
      }
      emit()
    }
    return current
  },
  current: () => current,
  elapsed: () => (current ? now() - current.start : 0),

  speak() {
    const line = nextLine()
    speakListeners.forEach((fn) => fn(line))
    return line
  },
  setTalking(v) {
    if (talking !== v) { talking = v; emit() }
  },
  setVoice(v) {
    voiceOn = !!v
    if (!voiceOn && typeof speechSynthesis !== 'undefined') speechSynthesis.cancel()
    emit()
  },
  voiceOn: () => voiceOn,
  sayAloud(text) {
    if (!voiceOn || typeof speechSynthesis === 'undefined') return
    try {
      const voices = speechSynthesis.getVoices()
      const voice = voices.find((v) => v.lang?.toLowerCase().startsWith('hi'))
      if (!voice) return // silently skip if no Hindi voice installed
      speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ''))
      u.voice = voice
      u.lang = 'hi-IN'
      u.rate = 1.02
      speechSynthesis.speak(u)
    } catch { /* voice is optional */ }
  },

  /* Step 5 hook: music engine calls avatar.beat(strength) on each kick */
  beat(strength = 1) {
    lastBeatAt = now()
    beatStrength = strength
    beatListeners.forEach((fn) => fn(strength))
  },
  onBeat(fn) {
    beatListeners.add(fn)
    return () => beatListeners.delete(fn)
  },
  /* 0..1 phase since last beat, or null if no recent beat */
  beatPhase() {
    const dt = now() - lastBeatAt
    return dt < 0.6 ? Math.min(1, dt / 0.5) : null
  },
  beatStrength: () => beatStrength,
}
const api = avatar

if (typeof window !== 'undefined') window.__aniketAvatar = avatar
export default avatar
