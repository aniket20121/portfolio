import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { avatar, reducedMotion } from '../core/avatar.js'
import { loop } from '../core/loop.js'

/* Step 4.7: Hinglish speech bubble projected to the avatar's head.
   Typewriter 28ms/char, holds ~3s, clamped inside the viewport. */
export default function SpeechBubble() {
  const [line, setLine] = useState(null)
  const [shown, setShown] = useState('')
  const wrap = useRef(null)
  const inner = useRef(null)
  const timers = useRef([])
  const lineRef = useRef(null)
  lineRef.current = line

  const clearTimers = () => {
    timers.current.forEach((id) => { clearTimeout(id); clearInterval(id) })
    timers.current = []
  }
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  useEffect(() => {
    const hide = () => {
      clearTimers()
      avatar.setTalking(false)
      if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel()
      const el = inner.current
      if (!el || reducedMotion()) { setLine(null); return }
      gsap.to(el, {
        y: -8, opacity: 0, duration: 0.25, ease: 'power2.in',
        onComplete: () => setLine(null),
      })
    }
    const show = (text) => {
      clearTimers()
      setLine(text)
      setShown('')
      avatar.setTalking(true)
      avatar.sayAloud(text)
      const reduced = reducedMotion()
      // pop-in next frame (element must exist)
      requestAnimationFrame(() => {
        if (!inner.current) return
        gsap.fromTo(inner.current,
          { scale: reduced ? 1 : 0.6, opacity: 0, y: reduced ? 0 : 8 },
          { scale: 1, opacity: 1, y: 0, duration: reduced ? 0.15 : 0.3, ease: reduced ? 'power1.out' : 'back.out(2)' })
      })
      if (reduced) {
        setShown(text)
        later(hide, 3200)
        return
      }
      const chars = [...text]
      const t0 = performance.now()
      const iv = setInterval(() => {
        const n = Math.min(chars.length, Math.floor((performance.now() - t0) / 28))
        setShown(chars.slice(0, n).join(''))
        if (n >= chars.length) clearInterval(iv)
      }, 28)
      timers.current.push(iv)
      later(() => avatar.setTalking(false), 28 * chars.length + 120)
      later(hide, 28 * chars.length + 3000)
    }
    const off = avatar.onSpeak(show)
    return () => { off(); clearTimers(); avatar.setTalking(false) }
  }, [])

  const place = () => {
    const el = wrap.current
    if (!el) return
    const { x, y, visible } = avatar.headScreen
    const w = Math.min(270, innerWidth - 24)
    const cx = Math.max(w / 2 + 8, Math.min(innerWidth - w / 2 - 8, x || innerWidth / 2))
    const cy = Math.max(96, (y || 160) - 18)
    el.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -100%)`
    el.style.setProperty('--tail-x', `${Math.max(-w / 2 + 26, Math.min(w / 2 - 26, x - cx))}px`)
    el.style.opacity = visible ? '1' : '0'
  }
  useLayoutEffect(() => { if (line) place() }, [line])
  /* follow the head every frame (transform only), clamped to viewport */
  useEffect(() => {
    if (!line) return
    return loop.add(place)
  }, [line])

  if (!line) return null
  return (
    <div ref={wrap} className="speech-wrap" aria-live="polite">
      <button
        ref={inner}
        type="button"
        className="speech-bubble"
        aria-label="Avatar says — tap for next line"
        onClick={() => avatar.speak()}
      >
        {shown}
        <span className="speech-tail" aria-hidden="true" />
      </button>
    </div>
  )
}
