/* Step 6: weather environment.
   One mutable `env` object is tweened with GSAP (1.8s power2.inOut) between
   presets; the scene reads it every frame, so transitions never snap.
   Scorpio mode blends its palette over whichever weather is active. */
import gsap from 'gsap'
import * as THREE from 'three'
import { appStore } from './state.js'

export { WEATHERS } from './weatherList.js'

const C = (hex) => new THREE.Color(hex)

/* clear = the existing Ghibli look, unchanged */
const PRESETS = {
  clear: {
    skyTop: '#0a1e4a', skyMid: '#16365e', horizon: '#4a7ca8', sunCol: '#ffd9a0',
    fog: '#0d1b3e', hemiSky: '#cfe8ff', hemiGround: '#24402e', sun: '#ffe0ae',
    accent: '#5eead4', tint: '#5eead4', constelColor: '#93c5fd', sunGlowColor: '#ffdf9e',
    fogNear: 10, fogFar: 32, hemi: 1.05, sunI: 2.65, sunX: 6, sunY: 8, sunZ: 4,
    accentI: 0.55, bloom: 0, particle: 1, cloud: 1, cloudDark: 0, snow: 0, wet: 0,
    stars: 0.25, lamp: 1, godRay: 1, exposure: 1.14, constel: 0.35, sunGlow: 0.65,
    moon: 0, rim: 0, rainAmt: 0, snowAmt: 0, fireflies: 0, tintA: 0,
  },
  rain: {
    skyTop: '#141e30', skyMid: '#27364e', horizon: '#4d6076', sunCol: '#9db4cc',
    fog: '#26334a', hemiSky: '#aebfd4', hemiGround: '#1d2b26', sun: '#b9c9dc',
    accent: '#7dd3fc', tint: '#33506e', constelColor: '#7dd3fc', sunGlowColor: '#b9c9dc',
    fogNear: 6, fogFar: 22, hemi: 0.78, sunI: 1.05, sunX: 4, sunY: 9, sunZ: 3,
    accentI: 0.4, bloom: 0.1, particle: 0.35, cloud: 1.4, cloudDark: 0.62, snow: 0, wet: 1,
    stars: 0, lamp: 1.6, godRay: 0.12, exposure: 1.02, constel: 0.1, sunGlow: 0.16,
    moon: 0, rim: 0, rainAmt: 1, snowAmt: 0, fireflies: 0, tintA: 0.15,
  },
  snow: {
    skyTop: '#24365e', skyMid: '#46608c', horizon: '#a8c4e2', sunCol: '#e8f2ff',
    fog: '#5d7699', hemiSky: '#e6f0ff', hemiGround: '#5a6b7d', sun: '#f2f7ff',
    accent: '#bae6fd', tint: '#bcd8f5', constelColor: '#bae6fd', sunGlowColor: '#eef6ff',
    fogNear: 7, fogFar: 26, hemi: 1.0, sunI: 1.7, sunX: 5, sunY: 8, sunZ: 4,
    accentI: 0.45, bloom: 0.2, particle: 0.5, cloud: 1.2, cloudDark: 0.28, snow: 1, wet: 0.25,
    stars: 0.12, lamp: 1.35, godRay: 0.4, exposure: 1.08, constel: 0.2, sunGlow: 0.4,
    moon: 0, rim: 0, rainAmt: 0, snowAmt: 1, fireflies: 0, tintA: 0.1,
  },
  sunset: {
    skyTop: '#2b1a4e', skyMid: '#7c2d5e', horizon: '#ff8a4c', sunCol: '#ff7a45',
    fog: '#4a2340', hemiSky: '#ffb4a2', hemiGround: '#3a2430', sun: '#ff7a45',
    accent: '#fb7185', tint: '#ff7a45', constelColor: '#fda4af', sunGlowColor: '#ff8a4c',
    fogNear: 9, fogFar: 30, hemi: 0.85, sunI: 2.4, sunX: 7, sunY: 1.6, sunZ: -3,
    accentI: 0.6, bloom: 0.3, particle: 0.85, cloud: 1.1, cloudDark: 0.12, snow: 0, wet: 0,
    stars: 0.3, lamp: 1.7, godRay: 1.9, exposure: 1.12, constel: 0.5, sunGlow: 1,
    moon: 0, rim: 1.6, rainAmt: 0, snowAmt: 0, fireflies: 0.35, tintA: 0.1,
  },
  night: {
    skyTop: '#02040f', skyMid: '#071228', horizon: '#14264a', sunCol: '#bcd6ff',
    fog: '#050a1c', hemiSky: '#5f7fb8', hemiGround: '#0c1626', sun: '#a9c6ff',
    accent: '#5eead4', tint: '#0a1e4a', constelColor: '#5eead4', sunGlowColor: '#bcd6ff',
    fogNear: 8, fogFar: 28, hemi: 0.24, sunI: 0.75, sunX: -6, sunY: 8, sunZ: -4,
    accentI: 0.85, bloom: 0.5, particle: 1.25, cloud: 0.55, cloudDark: 0.72, snow: 0, wet: 0,
    stars: 1, lamp: 2.3, godRay: 0.08, exposure: 1.05, constel: 1, sunGlow: 0.22,
    moon: 1, rim: 0.5, rainAmt: 0, snowAmt: 0, fireflies: 1, tintA: 0.16,
  },
}

/* Scorpio palette blended over the active weather */
const SCORPIO = {
  skyTop: '#1c0518', skyMid: '#4a1228', horizon: '#a04a34', sunCol: '#ff8a5c',
  fog: '#22060f', hemiSky: '#ffb4a2', hemiGround: '#33101c', sun: '#ff8f66',
  accent: '#fb7185', tint: '#fb7185', constelColor: '#fda4af', sunGlowColor: '#ff7a59',
}
const COLOR_KEYS = Object.keys(SCORPIO)
const NUM_KEYS = Object.keys(PRESETS.clear).filter((k) => !COLOR_KEYS.includes(k))

export const env = { flash: 0, shake: 0, lightningCount: 0 }
for (const k of COLOR_KEYS) env[k] = C(PRESETS.clear[k])
for (const k of NUM_KEYS) env[k] = PRESETS.clear[k]

/* materials/objects the scene registers for weather to drive */
export const weatherRegistry = {
  grassMats: [], // {mat, base:Color, rough}
  cloudSprites: [], // {mat, base:Color, opacity}
  counts: {}, // particle counts, for tests
}

function targetFor(name, scorpio) {
  const preset = PRESETS[name] || PRESETS.clear
  const out = { colors: {}, nums: {} }
  const blend = scorpio ? (name === 'clear' ? 0.88 : 0.45) : 0
  for (const k of COLOR_KEYS) {
    out.colors[k] = C(preset[k])
    if (blend) out.colors[k].lerp(C(SCORPIO[k]), blend)
  }
  for (const k of NUM_KEYS) out.nums[k] = preset[k]
  if (scorpio) {
    out.nums.constel = Math.max(out.nums.constel, 0.9)
    out.nums.lamp *= 1.15
  }
  return out
}

let tween = null
export function tweenWeather(name, scorpio, { duration = 1.8 } = {}) {
  const reduced = typeof matchMedia !== 'undefined' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches
  const dur = reduced ? Math.min(duration, 0.3) : duration
  const t = targetFor(name, scorpio)
  tween?.kill()
  tween = gsap.timeline()
  const { snow, ...nums } = t.nums
  tween.to(env, { ...nums, duration: dur, ease: 'power2.inOut' }, 0)
  /* island whitens slowly (6s in, 2.5s out) */
  tween.to(env, {
    snow,
    duration: reduced ? 0.3 : snow > env.snow ? 6 : 2.5,
    ease: 'power2.inOut',
  }, 0)
  for (const k of COLOR_KEYS) {
    const c = t.colors[k]
    tween.to(env[k], { r: c.r, g: c.g, b: c.b, duration: dur, ease: 'power2.inOut' }, 0)
  }
  return tween
}

export function setWeather(name, scorpio = false) {
  const next = PRESETS[name] ? name : 'clear'
  appStore.set({ weather: next })
  tweenWeather(next, scorpio)
  return next
}

/* deep link: ?weather=rain|snow|sunset|night */
if (typeof location !== 'undefined') {
  const params = new URLSearchParams(location.search)
  const w = params.get('weather')
  if (w && PRESETS[w]) {
    appStore.set({ weather: w })
    tweenWeather(w, params.has('scorpio'), { duration: 0 }) // snap before first paint
  }
}

if (typeof window !== 'undefined') {
  window.__portfolioWeather = { env, setWeather, tweenWeather, registry: weatherRegistry, appStore }
}
