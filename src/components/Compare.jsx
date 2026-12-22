import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { comparePairs } from '../config/compare.js'
import { loop } from '../core/loop.js'
import { useAsset } from '../core/assets.js'

gsap.registerPlugin(ScrollTrigger)
const clamp = (v) => Math.min(98, Math.max(2, v))
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function CompareSection() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)
  const [hint, setHint] = useState(true)
  const [xShown, setXShown] = useState(50)
  const stageRef = useRef(null)
  const rawRef = useRef(null)
  const edRef = useRef(null)
  const st = useRef({ target: 50, current: 50, dragging: false, visible: false, demoDone: false, demoTween: null })
  const pair = comparePairs[active]
  const rawSrc = useAsset(pair.raw)
  const edSrc = useAsset(pair.edited)
  const pairPoster = useAsset(pair.poster)

  /* smoothed handle via core loop: lerp 0.18, update only --x */
  useEffect(() => loop.add(() => {
    const s = st.current
    s.current += (s.target - s.current) * (reduced() ? 1 : 0.18)
    if (Math.abs(s.target - s.current) < 0.01) s.current = s.target
    stageRef.current?.style.setProperty('--x', `${s.current}%`)
    setXShown((prev) => (Math.round(s.current) !== prev ? Math.round(s.current) : prev))
  }), [])

  const playBoth = () => {
    if (!st.current.visible) return
    document.querySelectorAll('video').forEach((v) => {
      if (v !== rawRef.current && v !== edRef.current && !v.paused) v.pause()
    })
    rawRef.current?.play().catch(() => {})
    edRef.current?.play().catch(() => {})
  }
  const pauseBoth = () => { rawRef.current?.pause(); edRef.current?.pause() }

  /* visibility: play only on screen; intro demo once at >=50% */
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      st.current.visible = e.intersectionRatio >= 0.5
      if (st.current.visible) {
        if (playing) playBoth()
        if (!st.current.demoDone && !reduced()) {
          st.current.demoDone = true
          const obj = { v: 50 }
          st.current.demoTween = gsap.timeline({ delay: 0.35 })
            .to(obj, { v: 18, duration: 0.8, ease: 'power2.inOut', onUpdate: () => { st.current.target = obj.v } })
            .to(obj, { v: 82, duration: 0.8, ease: 'power2.inOut', onUpdate: () => { st.current.target = obj.v } })
            .to(obj, { v: 50, duration: 0.8, ease: 'power2.inOut', onUpdate: () => { st.current.target = obj.v } })
        }
      } else pauseBoth()
    }, { threshold: [0, 0.5] })
    if (stageRef.current) io.observe(stageRef.current)
    return () => io.disconnect()
  }, [playing, active])

  /* keep RAW locked to EDITED (drift > 0.05s) */
  useEffect(() => {
    const ed = edRef.current, raw = rawRef.current
    if (!ed || !raw) return
    const fix = () => { if (Math.abs(raw.currentTime - ed.currentTime) > 0.05) raw.currentTime = ed.currentTime }
    let rafId = 0
    if ('requestVideoFrameCallback' in ed) {
      const cb = () => { fix(); rafId = ed.requestVideoFrameCallback(cb) }
      rafId = ed.requestVideoFrameCallback(cb)
      return () => ed.cancelVideoFrameCallback?.(rafId)
    }
    ed.addEventListener('timeupdate', fix)
    return () => ed.removeEventListener('timeupdate', fix)
  }, [active])

  /* scroll-entry */
  useEffect(() => {
    if (reduced()) return
    const tween = gsap.fromTo(stageRef.current,
      { y: 60, rotateX: 10, opacity: 0 },
      { y: 0, rotateX: 0, opacity: 1, duration: 0.9, ease: 'expo.out',
        scrollTrigger: { trigger: stageRef.current, start: 'top 85%' } })
    return () => { tween.scrollTrigger?.kill(); tween.kill() }
  }, [])

  const setFromPointer = (e) => {
    const r = stageRef.current.getBoundingClientRect()
    st.current.target = clamp(((e.clientX - r.left) / r.width) * 100)
  }
  const onDown = (e) => {
    st.current.demoTween?.kill()
    st.current.dragging = true
    setHint(false)
    stageRef.current.setPointerCapture(e.pointerId)
    setFromPointer(e)
  }
  const onMove = (e) => { if (st.current.dragging) setFromPointer(e) }
  const onUp = () => { st.current.dragging = false }
  const onKey = (e) => {
    const s = st.current
    if (e.key === 'ArrowLeft') s.target = clamp(s.target - 2)
    else if (e.key === 'ArrowRight') s.target = clamp(s.target + 2)
    else if (e.key === 'Home') s.target = 2
    else if (e.key === 'End') s.target = 98
    else return
    e.preventDefault(); setHint(false); s.demoTween?.kill()
  }
  const switchTab = (i) => {
    if (i === active) return
    setActive(i)
    st.current.target = 50; st.current.current = 50
    if (!reduced()) gsap.fromTo(stageRef.current, { opacity: 0.25, scale: 0.985 },
      { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' })
  }
  const togglePlay = () => {
    const next = !playing
    setPlaying(next)
    if (next) playBoth(); else pauseBoth()
  }
  const toggleSound = () => {
    const next = !muted
    setMuted(next)
    if (edRef.current) edRef.current.muted = next
  }

  return (
    <div className="cmp-wrap">
      <div className="cmp-tabs" role="tablist" aria-label="Compare clips">
        <span className="cmp-tab-ind" style={{ transform: `translateX(${active * 100}%)` }} />
        {comparePairs.map((p, i) => (
          <button key={p.id} role="tab" aria-selected={i === active}
            className={i === active ? 'on' : ''} onClick={() => switchTab(i)}>{p.title}</button>
        ))}
      </div>

      <div ref={stageRef} className="cmp-stage" style={{ '--x': '50%' }}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <video key={`raw-${pair.id}`} ref={rawRef} className="cmp-layer" src={rawSrc}
          poster={pairPoster} muted loop playsInline preload="metadata" />
        <video key={`ed-${pair.id}`} ref={edRef} className="cmp-layer cmp-edited" src={edSrc}
          poster={pairPoster} muted={muted} loop playsInline preload="metadata" />
        <span className="cmp-pill cmp-pill-raw" style={{ opacity: xShown < 18 ? 0 : 1 }}>RAW</span>
        <span className="cmp-pill cmp-pill-ed" style={{ opacity: xShown > 82 ? 0 : 1 }}>EDITED</span>
        <div className="cmp-handle" role="slider" tabIndex={0} aria-label="Before after slider"
          aria-valuemin={0} aria-valuemax={100} aria-valuenow={xShown} onKeyDown={onKey}>
          <span className="cmp-grip">‹ ›</span>
        </div>
        {hint && <p className="cmp-hint">Drag to compare</p>}
      </div>

      <div className="cmp-controls">
        <button onClick={togglePlay} aria-label={playing ? 'Pause compare' : 'Play compare'}>{playing ? '⏸' : '▶'}</button>
        <button onClick={toggleSound} aria-label={muted ? 'Unmute edited audio' : 'Mute edited audio'}>{muted ? '🔇' : '🔊'}</button>
        <span>{pair.title} · flat vs graded</span>
      </div>
    </div>
  )
}
