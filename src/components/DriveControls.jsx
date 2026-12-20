/* Step 8: DOM drive controls — keyboard, virtual joystick, drift
   button, HUD, scroll lock. Writes into core/drive.js input. */
import { useEffect, useRef } from 'react'
import { driveState } from '../core/drive.js'
import { loop } from '../core/loop.js'
import { appStore } from '../core/state.js'

export function exitDrive() {
  driveState.resetInput()
  driveState.exiting = true // Drive.jsx glides camera back, then mode=explore
  /* failsafe: never trap the user in drive on a very slow device */
  setTimeout(() => {
    if (driveState.exiting) {
      driveState.exiting = false
      appStore.set({ mode: 'explore' })
    }
  }, 2000)
}

export default function DriveControls() {
  const speedEl = useRef()
  const joyBase = useRef()
  const joyKnob = useRef()

  /* scroll lock + hero in view; restore scroll on exit */
  useEffect(() => {
    const prevY = window.scrollY
    const prevOverflow = document.body.style.overflow
    window.scrollTo(0, 0)
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
      window.scrollTo(0, prevY)
    }
  }, [])

  /* keyboard */
  useEffect(() => {
    const down = (e) => {
      if (e.code === 'Escape' || e.key === 'Escape') { exitDrive(); return }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault()
      driveState.keys.add(e.code)
      driveState.syncInput()
    }
    const up = (e) => {
      driveState.keys.delete(e.code)
      driveState.syncInput()
    }
    const blur = () => driveState.resetInput()
    addEventListener('keydown', down)
    addEventListener('keyup', up)
    addEventListener('blur', blur)
    return () => {
      removeEventListener('keydown', down)
      removeEventListener('keyup', up)
      removeEventListener('blur', blur)
      driveState.resetInput()
    }
  }, [])

  /* HUD speed readout via core loop (no re-render) */
  useEffect(() => loop.add(() => {
    if (speedEl.current) {
      speedEl.current.textContent = String(Math.round(Math.abs(driveState.speed) * 18))
    }
  }), [])

  const joyHandlers = {
    onPointerDown: (e) => {
      e.currentTarget.setPointerCapture(e.pointerId)
      driveState.joy.active = true
      moveJoy(e)
    },
    onPointerMove: (e) => { if (driveState.joy.active) moveJoy(e) },
    onPointerUp: endJoy,
    onPointerCancel: endJoy,
  }
  function moveJoy(e) {
    const r = joyBase.current.getBoundingClientRect()
    let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
    let dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
    const m = Math.hypot(dx, dy)
    if (m > 1) { dx /= m; dy /= m }
    driveState.joy.x = dx
    driveState.joy.y = dy
    if (joyKnob.current) {
      joyKnob.current.style.transform = `translate(calc(-50% + ${dx * 34}px), calc(-50% + ${dy * 34}px))`
    }
    driveState.syncInput()
  }
  function endJoy() {
    driveState.joy.active = false
    driveState.joy.x = 0
    driveState.joy.y = 0
    if (joyKnob.current) joyKnob.current.style.transform = 'translate(-50%, -50%)'
    driveState.syncInput()
  }
  const driftHandlers = {
    onPointerDown: (e) => {
      e.currentTarget.setPointerCapture(e.pointerId)
      driveState.input.driftBtn = true
      driveState.syncInput()
      e.currentTarget.classList.add('on')
    },
    onPointerUp: (e) => {
      driveState.input.driftBtn = false
      driveState.syncInput()
      e.currentTarget.classList.remove('on')
    },
    onPointerCancel: (e) => {
      driveState.input.driftBtn = false
      driveState.syncInput()
      e.currentTarget.classList.remove('on')
    },
  }

  return (
    <div className="drive-ui" aria-label="Drive controls">
      <div className="drive-hud">
        <span className="drive-speed"><b ref={speedEl}>0</b> km/h</span>
        <span className="drive-hint drive-hint-desktop">W A S D drive · Space drift · Esc exit</span>
        <span className="drive-hint drive-hint-touch">Joystick drive · hold DRIFT to slide</span>
        <button type="button" className="drive-exit" onClick={exitDrive} aria-label="Exit drive mode">✕ Exit</button>
      </div>
      <div
        ref={joyBase}
        className="drive-joy"
        role="slider"
        aria-label="Drive joystick"
        aria-valuetext="Push up to accelerate, sideways to steer"
        {...joyHandlers}
      >
        <div ref={joyKnob} className="drive-knob" />
      </div>
      <button type="button" className="drive-drift" aria-label="Hold to drift" {...driftHandlers}>
        DRIFT
      </button>
    </div>
  )
}
