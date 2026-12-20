import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

/* Step 0.3 preloader: pink->cyan logo + % counter, clip-path wipe exit
   (0.8s expo.inOut). Progress = simulated minimum + window load gate,
   capped so it can never hang. Reduced motion: short fade. */
export default function Preloader({ onDone }) {
  const root = useRef(null)
  const bar = useRef(null)
  const [pct, setPct] = useState(0)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.ticker.lagSmoothing(0) // real-time even if WebGL janks the main thread
    const state = { p: 0 }
    let finished = false
    const render = () => {
      setPct(Math.round(state.p))
      if (bar.current) bar.current.style.transform = `scaleX(${state.p / 100})`
    }
    const finish = () => {
      if (finished || !root.current) return
      finished = true
      root.current.style.pointerEvents = 'none'
      let doneCalled = false
      const done = () => { if (doneCalled) return; doneCalled = true; setGone(true); onDone?.() }
      setTimeout(done, 1100) // exit tween fallback if the ticker is starved
      if (reduced) {
        gsap.to(root.current, { opacity: 0, duration: 0.2, ease: 'power2.out', onComplete: done })
      } else {
        gsap.to(root.current, {
          clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut', onComplete: done,
        })
      }
    }
    const tween = gsap.to(state, {
      p: 92, duration: reduced ? 0.3 : 1.1, ease: 'power3.out', onUpdate: render,
    })
    const complete = () => {
      gsap.to(state, { p: 100, duration: 0.35, ease: 'power2.out', onUpdate: render, onComplete: finish })
    }
    let loadTimer
    if (document.readyState === 'complete') loadTimer = setTimeout(complete, reduced ? 150 : 650)
    else {
      const onLoad = () => { loadTimer = setTimeout(complete, 350) }
      addEventListener('load', onLoad)
      loadTimer = setTimeout(complete, 2200) // hard cap, never hang
      var cleanupLoad = () => removeEventListener('load', onLoad)
    }
    const hardCap = setTimeout(finish, 3500) // never trap the user behind the loader
    return () => { tween.kill(); clearTimeout(loadTimer); clearTimeout(hardCap); cleanupLoad?.() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (gone) return null
  return (
    <div ref={root} className="preloader" role="status" aria-label={`Loading ${pct}%`}>
      <div className="pre-logo">AB<span>.</span></div>
      <div className="pre-bar"><i ref={bar} /></div>
      <div className="pre-pct">{pct}%</div>
    </div>
  )
}
