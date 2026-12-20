import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import gsap from 'gsap'
import { avatar } from '../core/avatar.js'
import { audio } from '../core/audio.js'
import { loop } from '../core/loop.js'
import { WEATHERS } from '../core/weatherList.js'
import { appStore, useAppState } from '../core/state.js'

/* Step 0.5 control dock. Buttons stay hidden until their step is built
   (enabled flag). Dev/test: append ?dock=1 to preview the dock + popovers. */
export const DOCK_BUTTONS = [
  { id: 'weather', icon: '🌦️', label: 'Weather', step: 6, enabled: true },
  { id: 'avatar', icon: '👋', label: 'Avatar', step: 4, enabled: true },
  { id: 'music', icon: '🎧', label: 'Music', step: 5, enabled: true },
  { id: 'game', icon: '🦂', label: 'Game', step: 7, enabled: true },
  { id: 'drive', icon: '🚗', label: 'Drive', step: 8, enabled: true },
]

function AvatarPopover() {
  const state = useSyncExternalStore(avatar.subscribe, avatar.getState)
  const act = (name) => () => avatar.play(name)
  return (
    <div className="avatar-pop">
      <strong>👋 Avatar</strong>
      <div className="avatar-actions">
        <button type="button" onClick={act('wave')}>👋 Wave</button>
        <button type="button" className={state.dancing ? 'on' : ''} aria-pressed={state.dancing} onClick={act('dance')}>
          🕺 {state.dancing ? 'Stop dance' : 'Dance'}
        </button>
        <button type="button" onClick={act('jump')}>🦘 Jump</button>
        <button type="button" onClick={() => avatar.random()}>🎲 Random</button>
      </div>
      <button
        type="button"
        className={`avatar-voice ${state.voiceOn ? 'on' : ''}`}
        aria-pressed={state.voiceOn}
        onClick={() => avatar.setVoice(!state.voiceOn)}
      >
        🔊 Voice {state.voiceOn ? 'ON' : 'OFF'}
      </button>
      <p className="avatar-tip">Tip: avatar ko click karo, baat karega!</p>
    </div>
  )
}

/* Step 5: glass mini-player. EQ bars read the real FFT via core loop
   and write transforms directly (no React re-render per frame). */
function MusicPopover() {
  const state = useSyncExternalStore(audio.subscribe, audio.getState)
  const bars = useRef([])
  useEffect(() => loop.add(() => {
    const bins = audio.freqBins(5)
    bars.current.forEach((el, i) => {
      if (el) el.style.transform = `scaleY(${0.12 + Math.min(1, bins[i] * 1.5) * 0.88})`
    })
  }), [])
  const title = state.track ? `${state.track.title} · ${state.track.artist}` : 'No track'
  return (
    <div className="music-pop">
      <strong>🎧 Music</strong>
      <div className="music-marquee" aria-label={title}>
        <span className={state.playing ? 'run' : ''}>{title}&nbsp;&nbsp;•&nbsp;&nbsp;{title}&nbsp;&nbsp;•&nbsp;&nbsp;</span>
      </div>
      <div className="music-eq" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} ref={(el) => { bars.current[i] = el }} />
        ))}
      </div>
      <div className="music-controls">
        <button type="button" aria-label="Previous track" onClick={() => audio.prev()}>⏮</button>
        <button
          type="button"
          className="music-play"
          aria-label={state.playing ? 'Pause music' : 'Play music'}
          aria-pressed={state.playing}
          onClick={() => audio.toggle()}
        >
          {state.playing ? '⏸' : '▶'}
        </button>
        <button type="button" aria-label="Next track" onClick={() => audio.next()}>⏭</button>
        <button
          type="button"
          className={state.muted ? 'on' : ''}
          aria-label={state.muted ? 'Unmute all sound' : 'Mute all sound'}
          aria-pressed={state.muted}
          onClick={() => audio.setMuted(!state.muted)}
        >
          {state.muted ? '🔇' : '🔊'}
        </button>
      </div>
      <label className="music-vol">
        <span>Volume</span>
        <input
          type="range" min="0" max="1" step="0.01" value={state.volume}
          aria-label="Music volume"
          onChange={(e) => audio.setVolume(parseFloat(e.target.value))}
        />
      </label>
      <p className="avatar-tip">Original loops — island beat par nachega!</p>
    </div>
  )
}

/* Step 6: weather picker. Tapping the active weather returns to Clear.
   Scorpio palette blends over the weather inside core/weather.js. */
function WeatherPopover() {
  const weather = useAppState((s) => s.weather)
  /* WeatherFX inside the lazy Stage subscribes to appStore.weather and
     tweens the env (Scorpio blend included) — dock stays THREE-free. */
  const pick = (id) => appStore.set({ weather: id === weather ? 'clear' : id })
  return (
    <div className="weather-pop">
      <strong>🌦️ Weather</strong>
      <div className="weather-grid" role="group" aria-label="Choose weather">
        {WEATHERS.map((w) => (
          <button
            key={w.id}
            type="button"
            className={weather === w.id ? 'on' : ''}
            aria-pressed={weather === w.id}
            onClick={() => pick(w.id)}
          >
            <span aria-hidden="true">{w.icon}</span> {w.label}
          </button>
        ))}
      </div>
      <p className="avatar-tip">Active weather phir dabao = Clear. Scorpio ke saath bhi chalega 🦂</p>
    </div>
  )
}

export default function Dock({ ready }) {
  const devPreview = typeof location !== 'undefined' && new URLSearchParams(location.search).has('dock')
  const buttons = DOCK_BUTTONS.filter((b) => b.enabled || devPreview)
  const [open, setOpen] = useState(null)
  const [showHint, setShowHint] = useState(() => {
    try { return localStorage.getItem('portfolio-music-hint') !== '1' } catch { return true }
  })
  const dismissHint = () => {
    setShowHint(false)
    try { localStorage.setItem('portfolio-music-hint', '1') } catch { /* noop */ }
  }
  const root = useRef(null)
  const pop = useRef(null)

  /* stagger entry after preloader */
  useEffect(() => {
    if (!ready || !root.current) return
    const items = root.current.querySelectorAll('.dock-btn')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.fromTo(items,
      { y: reduced ? 0 : 18, opacity: 0, scale: reduced ? 1 : 0.85 },
      { y: 0, opacity: 1, scale: 1, duration: reduced ? 0.2 : 0.55, ease: 'back.out(1.7)', stagger: 0.06 })
  }, [ready, buttons.length])

  /* Esc stack: game/drive exit first, then this popover, then reel player.
     In game/drive mode their own Esc handler owns the key, so skip here. */
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape' && appStore.get().mode === 'explore') setOpen(null)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  /* popover pop-in */
  useEffect(() => {
    if (!open || !pop.current) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.fromTo(pop.current,
      { scale: reduced ? 1 : 0.9, y: reduced ? 0 : 12, opacity: 0 },
      { scale: 1, y: 0, opacity: 1, duration: reduced ? 0.15 : 0.35, ease: 'back.out(1.6)' })
  }, [open])

  /* magnetic hover, max 8px (desktop, fine pointer only) */
  useEffect(() => {
    if (!root.current || !matchMedia('(pointer: fine)').matches) return
    const cleanups = []
    root.current.querySelectorAll('.dock-btn').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.3, ease: 'power3.out' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.3, ease: 'power3.out' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        xTo(gsap.utils.clamp(-8, 8, (e.clientX - (r.left + r.width / 2)) * 0.35))
        yTo(gsap.utils.clamp(-8, 8, (e.clientY - (r.top + r.height / 2)) * 0.35 - 4))
      }
      const leave = () => { xTo(0); yTo(0) }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [buttons.length])

  if (!buttons.length) return null
  const active = buttons.find((b) => b.id === open)
  return (
    <div ref={root} className="dock-wrap">
      {active && (
        <div ref={pop} className="dock-pop" role="dialog" aria-label={active.label}>
          {active.id === 'weather' ? (
            <WeatherPopover />
          ) : active.id === 'avatar' ? (
            <AvatarPopover />
          ) : active.id === 'music' ? (
            <MusicPopover />
          ) : (
            <>
              <strong>{active.icon} {active.label}</strong>
              <p>Coming in Step {active.step}.</p>
            </>
          )}
        </div>
      )}
      {showHint && ready && !open && (
        <button type="button" className="music-hint" onClick={() => { dismissHint(); setOpen('music') }}>
          🎧 Tap for music
        </button>
      )}
      <div className="dock" role="toolbar" aria-label="World controls">
        {buttons.map((b) => (
          <button
            key={b.id}
            className={`dock-btn ${open === b.id ? 'on' : ''}`}
            aria-label={b.label}
            aria-expanded={open === b.id}
            data-tip={b.label}
            onClick={() => {
              if (b.id === 'music') dismissHint()
              if (b.id === 'game') { setOpen(null); appStore.set({ mode: 'game' }); return }
              if (b.id === 'drive') { setOpen(null); appStore.set({ mode: 'drive' }); return }
              setOpen(open === b.id ? null : b.id)
            }}
          >
            <span className="dock-icon" aria-hidden="true">{b.icon}</span>
            <span className="dock-label">{b.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
