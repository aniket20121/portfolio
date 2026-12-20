/* Step 8: shared drive state — DOM controls write input, the 3D car
   reads it. Plain mutable object (no React re-render per frame). */
export const driveState = {
  active: false,
  exiting: false,
  speed: 0,          // signed forward speed, units/s
  speed01: 0,
  pos: { x: 0, z: 1.55 },
  heading: Math.PI,  // facing -z (toward torii) at spawn
  drifting: false,
  knocked: 0,
  input: { throttle: 0, steer: 0, drift: false },
  keys: new Set(),
  joy: { x: 0, y: 0, active: false },
  resetInput() {
    this.keys.clear()
    this.joy.x = 0; this.joy.y = 0; this.joy.active = false
    this.input.throttle = 0; this.input.steer = 0; this.input.drift = false
  },
  /* merge keyboard + joystick into input (called on any change) */
  syncInput() {
    const k = this.keys
    let throttle = 0
    let steer = 0
    if (k.has('KeyW') || k.has('ArrowUp')) throttle += 1
    if (k.has('KeyS') || k.has('ArrowDown')) throttle -= 1
    if (k.has('KeyA') || k.has('ArrowLeft')) steer -= 1
    if (k.has('KeyD') || k.has('ArrowRight')) steer += 1
    if (this.joy.active) {
      throttle = -this.joy.y
      steer = this.joy.x
    }
    this.input.throttle = Math.max(-1, Math.min(1, throttle))
    this.input.steer = Math.max(-1, Math.min(1, steer))
    this.input.drift = k.has('Space') || this.input.driftBtn === true
  },
}
if (typeof window !== 'undefined') window.__portfolioDrive = driveState
export default driveState
