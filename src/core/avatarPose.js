/* Step 4: procedural poses for the code-built chibi avatar (path C —
   node pivots + squash/stretch, no skeleton / no preview.glb).
   poseFor(name, elapsed, t) returns partial pose overrides; Scene blends
   them over the idle pose with a ~0.25s crossfade. */

export const ACTION_DURATIONS = {
  wave: 2.5,
  dance: Infinity, // loops until stopped
  jump: 1.25,
  spin: 1.6,
  bow: 1.9,
  'thumbs-up': 1.9,
  flex: 2.1,
  shrug: 1.8,
  stretch: 2.2,
  'look-around': 2.4,
  'head-scratch': 2.2,
  clap: 2.0,
  salute: 1.9,
  'peace-sign': 1.9,
}

export const RANDOM_IDLE_ACTIONS = [
  { name: 'spin', weight: 2 },
  { name: 'bow', weight: 2 },
  { name: 'thumbs-up', weight: 3 },
  { name: 'flex', weight: 2 },
  { name: 'shrug', weight: 3 },
  { name: 'stretch', weight: 3 },
  { name: 'look-around', weight: 3 },
  { name: 'head-scratch', weight: 2 },
  { name: 'clap', weight: 2 },
  { name: 'salute', weight: 2 },
  { name: 'peace-sign', weight: 3 },
]

const clamp01 = (v) => Math.max(0, Math.min(1, v))
const smooth = (a, b, v) => {
  const f = clamp01((v - a) / (b - a))
  return f * f * (3 - 2 * f)
}
/* in/out envelope for one-shots */
const env = (p, inAt = 0.16, outAt = 0.8) => smooth(0, inAt, p) * (1 - smooth(outAt, 1, p))
const lerp = (a, b, f) => a + (b - a) * f

export function poseFor(name, elapsed, t, { beatPhase = null } = {}) {
  const dur = ACTION_DURATIONS[name] ?? 1.8
  const p = dur === Infinity ? 0 : clamp01(elapsed / dur)
  const e = env(p)
  switch (name) {
    case 'wave': {
      const wag = Math.sin(elapsed * Math.PI * 2 * 3) * 0.44 // forearm ±25° @3Hz
      return {
        armRz: lerp(0.18, 2.5, e), foreRz: wag * e,
        armLz: -0.18 - 0.1 * e, headZ: 0.18 * e, headY: 0.15 * e,
        rootY: Math.abs(Math.sin(elapsed * Math.PI * 2)) * 0.03 * e,
      }
    }
    case 'dance': {
      const beat = beatPhase != null ? beatPhase : (t * 2) % 1 // 2Hz unless music beat drives it
      const sway = Math.sin(beat * Math.PI * 2)
      const pump = Math.sin(beat * Math.PI * 2)
      return {
        hipZ: sway * 0.175, // ±10°
        bodyZ: sway * 0.09,
        rootX: sway * 0.07,
        rootY: Math.abs(Math.sin(beat * Math.PI)) * 0.09,
        armRz: 2.05 + pump * 0.55, foreRz: -0.5 + pump * 0.45,
        armLz: -2.05 + pump * 0.55, foreLz: 0.5 + pump * 0.45,
        headZ: sway * 0.14, headX: Math.abs(Math.sin(beat * Math.PI)) * 0.12,
        squashY: 1 - Math.abs(Math.sin(beat * Math.PI)) * 0.035,
      }
    }
    case 'jump': {
      if (elapsed < 0.25) { // crouch
        const f = smooth(0, 0.25, elapsed)
        return { rootY: -0.17 * f, squashY: 1 - 0.15 * f, squashXZ: 1 + 0.09 * f, armRz: 0.7 * f, armLz: -0.7 * f, bodyX: 0.16 * f }
      }
      if (elapsed < 0.85) { // launch + fall (parabola)
        const f = (elapsed - 0.25) / 0.6
        return {
          rootY: Math.sin(f * Math.PI) * 0.88 - 0.05, squashY: 1.07, squashXZ: 0.96,
          armRz: 2.75, armLz: -2.75, foreRz: 0.25, foreLz: -0.25, headX: -0.14, bodyX: -0.05,
        }
      }
      const f = clamp01((elapsed - 0.85) / 0.4) // land squash + recover
      const squash = Math.sin(f * Math.PI)
      return { rootY: -0.1 * squash, squashY: 1 - 0.17 * squash, squashXZ: 1 + 0.11 * squash, armRz: 0.9 * squash, armLz: -0.9 * squash, bodyX: 0.14 * squash }
    }
    case 'spin': {
      const f = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
      return { rootRotY: f * Math.PI * 2, armRz: lerp(0.18, 1.45, e), armLz: lerp(-0.18, -1.45, e), rootY: Math.sin(p * Math.PI) * 0.1 }
    }
    case 'bow':
      return { bodyX: 0.58 * e, headX: 0.25 * e, armRz: lerp(0.18, -0.55, e), armLz: lerp(-0.18, 0.55, e), foreRz: -0.4 * e, foreLz: 0.4 * e, rootY: -0.05 * e }
    case 'thumbs-up':
      return { armRz: lerp(0.18, 0.85, e), foreRz: lerp(0, 2.15, e), headZ: 0.14 * e, rootY: Math.abs(Math.sin(elapsed * Math.PI * 2.4)) * 0.045 * e }
    case 'flex':
      return {
        armRz: lerp(0.18, 1.25, e), foreRz: lerp(0, 2.0, e),
        armLz: lerp(-0.18, -1.25, e), foreLz: lerp(0, -2.0, e),
        chest: 1 + 0.07 * e, headX: -0.1 * e, rootY: 0.03 * e,
      }
    case 'shrug':
      return {
        armRz: lerp(0.18, 1.05, e), foreRz: lerp(0, 0.85, e),
        armLz: lerp(-0.18, -1.05, e), foreLz: lerp(0, -0.85, e),
        headZ: 0.2 * e, rootY: 0.05 * e,
      }
    case 'stretch':
      return {
        armRz: lerp(0.18, 2.95, e), armLz: lerp(-0.18, -2.95, e),
        foreRz: 0.3 * e, foreLz: -0.3 * e, squashY: 1 + 0.06 * e,
        rootY: 0.07 * e, headX: -0.18 * e, bodyZ: Math.sin(elapsed * 2.2) * 0.06 * e,
      }
    case 'look-around':
      return {
        headY: Math.sin(elapsed * 2.6) * 0.62 * e, headX: Math.sin(elapsed * 1.7) * 0.1 * e,
        armRz: lerp(0.18, 2.3, e), foreRz: lerp(0, -1.15, e), rootRotY: Math.sin(elapsed * 1.3) * 0.22 * e,
      }
    case 'head-scratch':
      return {
        armRz: lerp(0.18, 2.65, e),
        foreRz: lerp(0, -1.55, e) + Math.sin(elapsed * Math.PI * 2 * 2.6) * 0.22 * e,
        headZ: -0.16 * e, headX: 0.1 * e,
      }
    case 'clap': {
      const c = Math.sin(elapsed * Math.PI * 2 * 2.6)
      return {
        armRx: -1.25 * e, armLx: -1.25 * e,
        armRz: lerp(0.18, 0.32 + c * 0.16, e), armLz: lerp(-0.18, -0.32 - c * 0.16, e),
        rootY: Math.abs(Math.sin(elapsed * Math.PI * 2.6)) * 0.05 * e, headZ: Math.sin(elapsed * 3) * 0.07 * e,
      }
    }
    case 'salute':
      return { armRz: lerp(0.18, 2.15, e), foreRz: lerp(0, -1.5, e), headX: -0.06 * e, rootY: 0.02 * e, squashY: 1 + 0.02 * e }
    case 'peace-sign':
      return {
        armRz: lerp(0.18, 2.7, e), foreRz: lerp(0, 0.35, e),
        headZ: 0.22 * e, rootY: Math.abs(Math.sin(elapsed * Math.PI * 2)) * 0.07 * e,
      }
    default:
      return {}
  }
}
