import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { loop } from '../core/loop.js'
import { appStore } from '../core/state.js'

/* Step 7: Scorpio catches stars. Lazy-loaded from App.jsx.
   One cute SVG Scorpio (animated legs / tail / claws), DOM stars,
   core-loop driven, local top-10 in localStorage. */

const GAME_SECONDS = 45
const STAR_LIFE = 3.5
const MAX_STARS = 8
const CATCH_R = 46
const LS_BEST = 'portfolio-scorpio-best'
const LS_SCORES = 'portfolio-scorpio-scores'
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function loadScores() {
  try {
    const arr = JSON.parse(localStorage.getItem(LS_SCORES) || '[]')
    return Array.isArray(arr) ? arr.filter((s) => s && typeof s.score === 'number').slice(0, 10) : []
  } catch { return [] }
}
function loadBest() {
  try { return Math.max(0, parseInt(localStorage.getItem(LS_BEST) || '0', 10) || 0) } catch { return 0 }
}
const sanitizeName = (raw) => raw.replace(/[^a-zA-Z0-9 _-]/g, '').trim().slice(0, 12)

function ScorpioSVG() {
  return (
    <svg viewBox="0 0 120 120" className="scorpio-svg" aria-hidden="true">
      <defs>
        <linearGradient id="scorp-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#e11d63" />
        </linearGradient>
        <linearGradient id="scorp-tail" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      {/* legs */}
      <g className="scorp-legs" stroke="#fb7185" strokeWidth="5" strokeLinecap="round" fill="none">
        <path className="leg l1" d="M38 62 L16 52 L8 66" />
        <path className="leg l2" d="M36 74 L13 74 L6 88" />
        <path className="leg l3" d="M40 86 L20 98 L14 110" />
        <path className="leg r1" d="M82 62 L104 52 L112 66" />
        <path className="leg r2" d="M84 74 L107 74 L114 88" />
        <path className="leg r3" d="M80 86 L100 98 L106 110" />
      </g>
      {/* tail, curled over the back */}
      <g className="scorp-tail">
        <path d="M60 92 C 88 96, 104 78, 98 54 C 94 38, 80 30, 70 36" fill="none"
          stroke="url(#scorp-tail)" strokeWidth="9" strokeLinecap="round" />
        <path d="M70 36 L58 26 L74 24 Z" fill="#fbbf24" className="scorp-sting" />
        <circle cx="97" cy="60" r="5" fill="#5eead4" />
        <circle cx="90" cy="44" r="4.5" fill="#5eead4" />
      </g>
      {/* claws */}
      <g className="scorp-claw left">
        <path d="M42 46 C 28 40, 20 28, 24 16 C 32 22, 38 22, 44 18 C 46 30, 46 40, 42 46Z" fill="#fb7185" />
        <circle cx="33" cy="30" r="4" fill="#5eead4" />
      </g>
      <g className="scorp-claw right">
        <path d="M78 46 C 92 40, 100 28, 96 16 C 88 22, 82 22, 76 18 C 74 30, 74 40, 78 46Z" fill="#fb7185" />
        <circle cx="87" cy="30" r="4" fill="#5eead4" />
      </g>
      {/* body + head */}
      <ellipse cx="60" cy="74" rx="24" ry="27" fill="url(#scorp-body)" />
      <ellipse cx="60" cy="80" rx="15" ry="18" fill="rgba(255,255,255,.16)" />
      <circle cx="60" cy="46" r="17" fill="url(#scorp-body)" />
      <circle cx="53" cy="43" r="4.6" fill="#14102a" />
      <circle cx="67" cy="43" r="4.6" fill="#14102a" />
      <circle cx="54.6" cy="41.4" r="1.6" fill="#fff" />
      <circle cx="68.6" cy="41.4" r="1.6" fill="#fff" />
      <path d="M53 53 Q60 58 67 53" fill="none" stroke="#14102a" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="46" cy="50" r="3.4" fill="rgba(251,113,133,.75)" />
      <circle cx="74" cy="50" r="3.4" fill="rgba(251,113,133,.75)" />
    </svg>
  )
}

let starId = 0
let fxId = 0

export default function Game({ onExit }) {
  const rootRef = useRef(null)
  const fieldRef = useRef(null)
  const scorpRef = useRef(null)
  const [phase, setPhase] = useState('ready') // ready | playing | done
  const [hud, setHud] = useState({ score: 0, time: GAME_SECONDS, combo: 1, best: loadBest() })
  const [stars, setStars] = useState([])
  const [fx, setFx] = useState([]) // bursts + floating scores
  const [scores, setScores] = useState(loadScores)
  const [name, setName] = useState('')
  const [saved, setSaved] = useState(false)
  const [newBest, setNewBest] = useState(false)
  const [stingKey, setStingKey] = useState(0)

  const g = useRef({
    phase: 'ready', score: 0, streak: 0, combo: 1, time: GAME_SECONDS,
    stars: [], spawnIn: 0, pos: { x: 0, y: 0 }, target: { x: 0, y: 0 },
    angle: 0, speed: 0, prevBest: loadBest(), audioCtx: null, started: false, lastNow: 0, hiddenAt: 0,
  })

  const syncHud = () => {
    const s = g.current
    setHud({ score: s.score, time: Math.ceil(s.time), combo: s.combo, best: Math.max(loadBest(), s.score) })
  }

  const blip = (golden, combo) => {
    if (appStore.get().muted) return
    try {
      const ctx = g.current.audioCtx
      if (!ctx) return
      if (ctx.state === 'suspended') ctx.resume()
      const o = ctx.createOscillator()
      const gain = ctx.createGain()
      const base = golden ? 880 : 540 + combo * 60
      o.type = 'sine'
      o.frequency.setValueAtTime(base, ctx.currentTime)
      o.frequency.exponentialRampToValueAtTime(base * 1.6, ctx.currentTime + 0.12)
      gain.gain.setValueAtTime(0.14, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18)
      o.connect(gain).connect(ctx.destination)
      o.start(); o.stop(ctx.currentTime + 0.2)
    } catch { /* audio is a bonus */ }
  }

  const burst = (x, y, golden, points) => {
    const id = ++fxId
    const colors = golden ? ['#fbbf24', '#fde68a', '#fb7185'] : ['#fb7185', '#5eead4', '#fbbf24']
    const parts = Array.from({ length: 20 }, (_, i) => {
      const a = (i / 20) * Math.PI * 2 + Math.random() * 0.4
      const d = 34 + Math.random() * 52
      return { dx: Math.cos(a) * d, dy: Math.sin(a) * d, c: colors[i % 3], s: 4 + Math.random() * 5 }
    })
    setFx((prev) => [...prev.slice(-5), { id, x, y, parts, points, golden }])
    setTimeout(() => setFx((prev) => prev.filter((f) => f.id !== id)), 950)
  }

  const spawnStar = (atX, atY, forceGolden) => {
    const field = fieldRef.current
    if (!field || g.current.stars.length >= MAX_STARS) return null
    const r = field.getBoundingClientRect()
    const pad = 44
    const star = {
      id: ++starId,
      x: atX ?? pad + Math.random() * Math.max(60, r.width - pad * 2),
      y: atY ?? pad + 54 + Math.random() * Math.max(60, r.height - pad * 2 - 54),
      golden: forceGolden ?? Math.random() < 0.1,
      age: 0, dying: false,
    }
    g.current.stars = [...g.current.stars, star]
    setStars(g.current.stars)
    return star
  }

  const endGame = () => {
    const s = g.current
    s.phase = 'done'
    setPhase('done')
    const isBest = s.score > s.prevBest && s.score > 0
    setNewBest(isBest)
    if (isBest) { try { localStorage.setItem(LS_BEST, String(s.score)) } catch { /* noop */ } }
    syncHud()
  }

  const start = () => {
    const s = g.current
    // audio only after this user gesture
    if (!s.audioCtx) {
      try { s.audioCtx = new (window.AudioContext || window.webkitAudioContext)() } catch { /* noop */ }
    }
    if (s.audioCtx?.state === 'suspended') s.audioCtx.resume()
    s.phase = 'playing'; s.score = 0; s.streak = 0; s.combo = 1
    s.time = GAME_SECONDS; s.stars = []; s.spawnIn = 0.15; s.prevBest = loadBest(); s.started = true
    setStars([]); setFx([]); setSaved(false); setNewBest(false); setName('')
    setPhase('playing')
    syncHud()
    spawnStar(); spawnStar()
  }

  const exit = () => {
    g.current.phase = 'ready'
    onExit?.()
  }

  /* scroll lock + Esc + centre Scorpio on mount; full cleanup on unmount */
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const field = fieldRef.current
    if (field) {
      const r = field.getBoundingClientRect()
      g.current.pos = { x: r.width / 2, y: r.height / 2 }
      g.current.target = { ...g.current.pos }
    }
    const onKey = (e) => { if (e.key === 'Escape') exit() }
    addEventListener('keydown', onKey)
    const onVis = () => {
      if (document.hidden) g.current.hiddenAt = performance.now()
      else if (g.current.hiddenAt) { g.current.lastNow += performance.now() - g.current.hiddenAt; g.current.hiddenAt = 0 }
    }
    document.addEventListener('visibilitychange', onVis)
    if (!reduced() && rootRef.current) {
      gsap.fromTo(rootRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' })
      gsap.fromTo('.game-hud', { y: -26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'expo.out', delay: 0.05 })
      gsap.fromTo('.game-card', { y: 34, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'back.out(1.6)', delay: 0.1 })
    }
    return () => {
      document.body.style.overflow = prevOverflow
      removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVis)
      g.current.audioCtx?.close?.().catch(() => {})
      g.current.audioCtx = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* main game loop on the shared core loop (pauses when tab hidden) */
  useEffect(() => loop.add((dtClamped) => {
    const s = g.current
    // wall-clock dt for timer/stars (core dt is clamped for physics; on a
    // slow device the 45s must still be 45 real seconds). Hidden-tab time
    // is excluded via hiddenAt adjustment above.
    const now = performance.now()
    const dt = s.lastNow ? Math.min(5, (now - s.lastNow) / 1000) : dtClamped
    s.lastNow = now
    const field = fieldRef.current
    const scorp = scorpRef.current
    if (!field || !scorp) return

    // Scorpio chases the pointer, damped (lerp .14 @60fps, dt-corrected)
    const k = 1 - Math.pow(1 - 0.14, Math.min(dt, 0.1) * 60)
    const dx = s.target.x - s.pos.x
    const dy = s.target.y - s.pos.y
    s.pos.x += dx * k
    s.pos.y += dy * k
    const vx = dx * k / Math.max(dt, 0.001)
    const vy = dy * k / Math.max(dt, 0.001)
    s.speed = Math.hypot(vx, vy)
    if (s.speed > 24) {
      const targetAngle = Math.atan2(vy, vx) * 180 / Math.PI + 90
      let diff = ((targetAngle - s.angle + 540) % 360) - 180
      s.angle += diff * Math.min(1, dt * 10)
    }
    const legDur = s.speed > 30 ? Math.max(0.16, 0.55 - s.speed / 1400) : 0.9
    scorp.style.transform = `translate(${s.pos.x}px, ${s.pos.y}px) translate(-50%,-50%) rotate(${s.angle}deg)`
    scorp.style.setProperty('--leg-dur', `${legDur}s`)
    scorp.classList.toggle('running', s.speed > 60)

    if (s.phase !== 'playing') return

    s.time -= dt
    if (s.time <= 0) { s.time = 0; syncHud(); endGame(); return }

    s.spawnIn -= dt
    if (s.spawnIn <= 0) {
      spawnStar()
      s.spawnIn = 0.5 + Math.random() * 0.6
    }

    let changed = false
    const next = []
    for (const star of s.stars) {
      star.age += dt
      const dist = Math.hypot(star.x - s.pos.x, star.y - s.pos.y)
      if (dist < CATCH_R) {
        // catch!
        s.combo = Math.min(5, 1 + Math.floor(s.streak / 3))
        const points = (star.golden ? 30 : 10) * s.combo
        s.score += points
        s.streak += 1
        s.combo = Math.min(5, 1 + Math.floor(s.streak / 3))
        burst(star.x, star.y, star.golden, points)
        blip(star.golden, s.combo)
        setStingKey((v) => v + 1)
        if (!reduced() && field) {
          gsap.fromTo(field, { x: -4 }, { x: 0, duration: 0.12, ease: 'power2.out' })
        }
        changed = true
        syncHud()
        continue
      }
      if (star.age >= STAR_LIFE) {
        s.streak = 0; s.combo = 1 // expire resets combo
        changed = true
        syncHud()
        continue
      }
      if (!star.dying && star.age > STAR_LIFE - 0.28) { star.dying = true; changed = true }
      next.push(star)
    }
    if (changed) { s.stars = next; setStars(next) }
    else s.stars = next

    // timer HUD at 1s granularity
    if (Math.ceil(s.time) !== hud.time) syncHud()
  }), [hud.time])

  /* results card flip + scoreboard stagger + confetti */
  useEffect(() => {
    if (phase !== 'done' || reduced()) return
    gsap.fromTo('.game-card.results', { rotateX: 68, y: 40, opacity: 0 },
      { rotateX: 0, y: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.5)' })
    gsap.fromTo('.game-scores li', { x: -18, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.45, ease: 'power3.out', stagger: 0.05, delay: 0.25 })
  }, [phase, scores])

  /* debug/test hook (harmless, used by headless verification) */
  useEffect(() => {
    window.__scorpioGame = {
      state: () => ({
        phase: g.current.phase, score: g.current.score, streak: g.current.streak,
        combo: g.current.combo, time: g.current.time, stars: g.current.stars.length,
        best: loadBest(), mode: appStore.get().mode,
        pos: { ...g.current.pos }, target: { ...g.current.target },
      }),
      start,
      spawnAt: (x, y, golden) => spawnStar(x, y, golden),
      moveTo: (x, y) => { g.current.target = { x, y } },
      teleport: (x, y) => { g.current.pos = { x, y }; g.current.target = { x, y } },
      setTime: (sec) => { g.current.time = sec },
      starList: () => g.current.stars.map((s) => ({ x: s.x, y: s.y, golden: s.golden })),
    }
    return () => { delete window.__scorpioGame }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onPointer = (e) => {
    const r = fieldRef.current?.getBoundingClientRect()
    if (!r) return
    g.current.target = { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const saveScore = () => {
    const clean = sanitizeName(name)
    if (clean.length < 3 || saved) return
    const entry = { name: clean, score: g.current.score, date: new Date().toISOString().slice(0, 10) }
    const next = [...scores, entry].sort((a, b) => b.score - a.score).slice(0, 10)
    setScores(next)
    setSaved(true)
    try { localStorage.setItem(LS_SCORES, JSON.stringify(next)) } catch { /* noop */ }
  }

  return (
    <div ref={rootRef} className="game-overlay" role="dialog" aria-modal="true" aria-label="Scorpio catches stars game">
      <div
        ref={fieldRef}
        className="game-field"
        onPointerMove={onPointer}
        onPointerDown={onPointer}
      >
        {stars.map((star) => (
          <span
            key={star.id}
            className={`game-star ${star.golden ? 'golden' : ''} ${star.dying ? 'dying' : ''}`}
            style={{ left: star.x, top: star.y }}
            aria-hidden="true"
          >
            <i>⭐</i>
          </span>
        ))}

        {fx.map((f) => (
          <span key={f.id} className="game-fx" style={{ left: f.x, top: f.y }} aria-hidden="true">
            {f.parts.map((p, i) => (
              <i key={i} style={{ '--dx': `${p.dx}px`, '--dy': `${p.dy}px`, background: p.c, width: p.s, height: p.s }} />
            ))}
            <b className={f.golden ? 'golden' : ''}>+{f.points}</b>
          </span>
        ))}

        <div ref={scorpRef} className="game-scorpio" aria-hidden="true">
          <div key={stingKey} className={stingKey ? 'scorp-sting-anim' : ''}>
            <ScorpioSVG />
          </div>
        </div>
      </div>

      <div className="game-hud" aria-live="polite">
        <span>⭐ Score <b>{hud.score}</b></span>
        <span className={hud.time <= 10 && phase === 'playing' ? 'urgent' : ''}>⏱ {hud.time}s</span>
        <span>🔥 Combo <b>x{hud.combo}</b></span>
        <span>🏆 Best <b>{hud.best}</b></span>
        <button type="button" className="game-exit" onClick={exit} aria-label="Exit game">✕ Exit</button>
      </div>

      {phase === 'ready' && (
        <div className="game-card">
          <div className="game-card-scorp"><ScorpioSVG /></div>
          <h2>Catch the stars! 45s</h2>
          <p>Move your mouse or finger — Scorpio will chase it. Golden stars = triple points. Don&apos;t let stars expire, combo resets!</p>
          <button type="button" className="btn primary" onClick={start}>▶ Start</button>
          <button type="button" className="btn ghost" onClick={exit}>Exit</button>
        </div>
      )}

      {phase === 'done' && (
        <div className="game-card results">
          {newBest && (
            <div className="game-confetti" aria-hidden="true">
              {Array.from({ length: 36 }, (_, i) => (
                <i key={i} style={{
                  '--x': `${(Math.random() - 0.5) * 340}px`,
                  '--d': `${Math.random() * 0.35}s`,
                  background: ['#fb7185', '#5eead4', '#fbbf24'][i % 3],
                }} />
              ))}
            </div>
          )}
          <h2>{newBest ? '🎉 New high score!' : 'Time up!'}</h2>
          <p className="game-final">Score <b>{hud.score}</b> · Best <b>{hud.best}</b></p>
          {!saved ? (
            <div className="game-save">
              <input
                value={name}
                onChange={(e) => setName(e.target.value.slice(0, 12))}
                placeholder="Your name (3-12 chars)"
                aria-label="Your name for the scoreboard"
                maxLength={12}
              />
              <button type="button" className="btn primary" onClick={saveScore} disabled={sanitizeName(name).length < 3}>
                Save score
              </button>
            </div>
          ) : <p className="game-saved">✅ Saved to scoreboard</p>}
          {scores.length > 0 && (
            <ol className="game-scores">
              {scores.map((s, i) => (
                <li key={`${s.name}-${s.score}-${i}`}>
                  <span>{i + 1}. {s.name}</span><b>{s.score}</b>
                </li>
              ))}
            </ol>
          )}
          <div className="game-card-btns">
            <button type="button" className="btn primary" onClick={start}>↻ Replay</button>
            <button type="button" className="btn ghost" onClick={exit}>Exit</button>
          </div>
        </div>
      )}
    </div>
  )
}
