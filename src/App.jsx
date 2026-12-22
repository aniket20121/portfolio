import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'

const Stage = lazy(() => import('./components/Stage.jsx'))
const Game = lazy(() => import('./components/Game.jsx'))
const DriveControls = lazy(() => import('./components/DriveControls.jsx'))
import ProjectsShowcase from './components/Projects.jsx'
import ReelsSection from './components/Reels.jsx'
import CompareSection from './components/Compare.jsx'
import HireSection from './components/Hire.jsx'
import Preloader from './components/Preloader.jsx'
import Dock from './components/Dock.jsx'
import SpeechBubble from './components/SpeechBubble.jsx'
import { startQualityGovernor } from './core/quality.js'
import { appStore, useAppState } from './core/state.js'
import { content } from './config/content.js'
import { useAsset } from './core/assets.js'

const EMAIL = 'Bhatianiket07@gmail.com'
const PHONE = '+91 7827894172'
const WHATSAPP = `https://wa.me/${content.hire.whatsappNumber}`
const GITHUB = 'https://github.com/aniket20121'
const LIVE = 'https://aniket20121.github.io/portfolio'

function webglOK() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

class CanvasBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

/* LYRC-style kinetic headline: words pop in, emphasis cycles like lyric beats */
const HERO_WORDS = [
  { text: 'ANIKET', cls: 'kw-solid' },
  { text: 'edits', cls: 'kw-serif' },
  { text: 'REELS', cls: 'kw-outline' },
  { text: 'THAT POP!', cls: 'kw-red' },
]
function KineticHero() {
  const [beat, setBeat] = useState(-1)
  const [shown, setShown] = useState(-1)
  useEffect(() => {
    const start = setTimeout(() => { setBeat(0); setShown(0) }, 250)
    let step = 0
    const iv = setInterval(() => {
      step += 1
      setBeat(step % HERO_WORDS.length)
      setShown((v) => Math.max(v, Math.min(step, HERO_WORDS.length - 1)))
    }, 780)
    return () => { clearTimeout(start); clearInterval(iv) }
  }, [])
  return (
    <h1 className="kinetic" aria-label="Aniket edits reels that pop">
      {HERO_WORDS.map((w, i) => (
        <span
          key={w.text}
          className={`kw ${w.cls} ${beat === i ? 'beat' : ''} ${shown >= i ? 'shown' : ''}`}
          style={{ transitionDelay: `${i * 130}ms` }}
        >
          {w.text}
        </span>
      ))}
    </h1>
  )
}

/* section title with word-by-word lyric reveal */
function KineticTitle({ words }) {
  return (
    <h2 className="kinetic-title reveal">
      {words.map((w, i) => (
        <span key={i} className={`ktw ${w.cls || ''}`} style={{ transitionDelay: `${i * 110}ms` }}>
          {w.text}
        </span>
      ))}
    </h2>
  )
}

function Counter({ to, suffix = '' }) {
  const ref = useRef()
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const f = Math.min(1, (t - t0) / 1300)
        setVal(Math.round(to * (1 - Math.pow(1 - f, 3))))
        if (f < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <span ref={ref}>{val}{suffix}</span>
}

const MARQUEE = ['REELS THAT POP', 'HOOKS', 'CAPTIONS', 'BEAT-SYNC CUTS', '3D WEB', 'SCORPIO MODE', '₹2,000 TRIAL', 'LET’S GO']
function Marquee() {
  const row = [...MARQUEE, ...MARQUEE]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div className="marquee-half" key={half}>
            {row.map((w, i) => (
              <span key={i} className={`mq ${i % 3 === 0 ? 'mq-red' : i % 3 === 1 ? 'mq-outline' : ''}`}>
                {w} <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* glowing pointer: bright core + halo ring + light trail (desktop only) */
function CursorFX() {
  const core = useRef()
  const ring = useRef()
  const halo = useRef()
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.documentElement.classList.add('glow-cursor')
    let x = innerWidth / 2, y = innerHeight / 2
    let rx = x, ry = y, hx = x, hy = y, tx = x, ty = y, last = 0
    let raf
    const loop = () => {
      x += (tx - x) * 0.55; y += (ty - y) * 0.55
      rx += (tx - rx) * 0.22; ry += (ty - ry) * 0.22
      hx += (tx - hx) * 0.09; hy += (ty - hy) * 0.09
      if (core.current) core.current.style.transform = `translate(${x}px, ${y}px)`
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      if (halo.current) halo.current.style.transform = `translate(${hx}px, ${hy}px)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const onMove = (e) => {
      tx = e.clientX; ty = e.clientY
      document.documentElement.classList.add('cursor-on')
      const hot = e.target.closest?.('a, button, .lift, .reel2-card, .track, .product, .planet, .proj-dot')
      document.documentElement.classList.toggle('cursor-hot', !!hot)
      const now = performance.now()
      if (now - last > 46) {
        last = now
        const s = document.createElement('span')
        s.className = 'cursor-trail'
        s.style.left = `${e.clientX}px`
        s.style.top = `${e.clientY}px`
        document.body.appendChild(s)
        setTimeout(() => s.remove(), 620)
      }
    }
    const onDown = () => document.documentElement.classList.add('cursor-down')
    const onUp = () => document.documentElement.classList.remove('cursor-down')
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerdown', onDown)
    addEventListener('pointerup', onUp)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerdown', onDown)
      removeEventListener('pointerup', onUp)
      document.documentElement.classList.remove('glow-cursor', 'cursor-on', 'cursor-hot', 'cursor-down')
    }
  }, [])
  return (
    <>
      <div ref={halo} className="cursor-halo" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={core} className="cursor-core" aria-hidden="true" />
    </>
  )
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.14 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  const [scorpio, setScorpio] = useState(
    () => typeof location !== 'undefined' && new URLSearchParams(location.search).has('scorpio')
  )
  const [gl] = useState(webglOK)
  const scrollRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0 })
  const dragRef = useRef({ target: 0, current: 0, dragging: false, lastX: 0 })
  const [dragging, setDragging] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false) /* MOBILE FIX: hamburger drawer state */
  const mode = useAppState((st) => st.mode)
  /* ?game=1 deep-link + lazy-prefetch the game chunk after first paint */
  useEffect(() => {
    if (new URLSearchParams(location.search).has('game')) appStore.set({ mode: 'game' })
    if (new URLSearchParams(location.search).has('drive')) appStore.set({ mode: 'drive' })
    const t = setTimeout(() => { import('./components/Game.jsx'); import('./components/Drive.jsx') }, 2500)
    return () => clearTimeout(t)
  }, [])
  useReveal()
  useEffect(() => startQualityGovernor(), [])

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      scrollRef.current = max > 0 ? scrollY / max : 0
    }
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / innerWidth - 0.5) * 2
      mouseRef.current.y = -(e.clientY / innerHeight - 0.5) * 2
      document.documentElement.style.setProperty('--px', mouseRef.current.x.toFixed(3))
      document.documentElement.style.setProperty('--py', mouseRef.current.y.toFixed(3))
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('pointermove', onMove, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('pointermove', onMove)
    }
  }, [])

  /* magnetic buttons */
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const cleanups = []
    document.querySelectorAll('.btn, .scorpio-btn').forEach((el) => {
      const move = (e) => {
        const r = el.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        el.style.transform = `translate(${dx * 0.24}px, ${dy * 0.3 - 9}px) scale(1.07)`
      }
      const leave = () => { el.style.transform = '' }
      el.addEventListener('mousemove', move)
      el.addEventListener('mouseleave', leave)
      cleanups.push(() => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [])

  /* honour #section deep links after React renders */
  useEffect(() => {
    if (!location.hash) return
    const t = setTimeout(() => {
      document.querySelector(location.hash)?.scrollIntoView({ behavior: 'instant' })
    }, 700)
    return () => clearTimeout(t)
  }, [])

  const dragHandlers = {
    onPointerDown: (e) => {
      if (appStore.get().mode === 'drive') return // no orbit-drag while driving
      dragRef.current.dragging = true
      dragRef.current.lastX = e.clientX
      setDragging(true)
    },
    onPointerMove: (e) => {
      if (!dragRef.current.dragging) return
      dragRef.current.target += (e.clientX - dragRef.current.lastX) * 0.006
      dragRef.current.lastX = e.clientX
    },
    onPointerUp: () => { dragRef.current.dragging = false; setDragging(false) },
    onPointerLeave: () => { dragRef.current.dragging = false; setDragging(false) },
  }

  const profileSrc = useAsset('assets/profile.jpg')
  const fallback = (
    <div className="gl-fallback">
      <img src={profileSrc} alt="Aniket Bhati" />
    </div>
  )

  return (
    <div className={`${scorpio ? 'app scorpio' : 'app'}${mode === 'drive' ? ' driving' : ''}`}>
      <Preloader onDone={() => setLoaded(true)} />
      <Dock ready={loaded} />
      {mode === 'game' && (
        <Suspense fallback={null}>
          <Game onExit={() => appStore.set({ mode: 'explore' })} />
        </Suspense>
      )}
      {mode === 'drive' && (
        <Suspense fallback={null}>
          <DriveControls />
        </Suspense>
      )}
      <SpeechBubble />
      <CursorFX />
      {/* 3D world — fixed behind everything */}
      <div className={`stage ${dragging ? 'grabbing' : ''}`} {...dragHandlers} aria-hidden="true">
        {gl ? (
          <CanvasBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <Stage scorpio={scorpio} scrollRef={scrollRef} mouseRef={mouseRef} dragRef={dragRef} />
            </Suspense>
          </CanvasBoundary>
        ) : (
          fallback
        )}
        <div className="vignette" />
      </div>

      {/* nav */}
      <header className="nav">
        <a className="logo" href="#top">AB<span>.</span></a>
        <nav>
          <a href="#reels">Reels</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="hire-pill"
          href="#hire"
          onClick={(e) => {
            e.preventDefault()
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            document.getElementById('hire')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
            history.replaceState(null, '', '#hire')
          }}
        >
          Hire Me
        </a>
        <button
          className="scorpio-btn lift"
          onClick={() => setScorpio((s) => !s)}
          aria-pressed={scorpio}
        >
          🦂 {scorpio ? 'Scorpio ON' : 'Turn on Scorpio'}
        </button>
        {/* MOBILE FIX: hamburger + drawer (hidden on desktop via CSS) */}
        <button
          className="menu-btn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
        {menuOpen && (
          <nav className="mobile-menu" aria-label="Mobile">
            <a href="#reels" onClick={() => setMenuOpen(false)}>Reels</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <p className="kicker reveal">✦ Hi, I&apos;m Aniket Bhati · Reel editor · Web creator · Delhi, India</p>
          <KineticHero />
          <p className="sub reveal">
            I cut scroll-stopping reels and build playful 3D web experiences.
            This whole page is a tiny world — drag it, scroll it, explore it.
          </p>
          <div className="cta-row reveal">
            {/* MOBILE FIX: clear Hire Me CTA in hero (hidden on desktop) */}
            <a className="btn primary lift mobile-hire-cta" href="#hire">Hire Me</a>
            <a className="btn primary lift" href="#reels">Watch my work ↓</a>
            <a className="btn ghost lift" href={WHATSAPP}>WhatsApp me ↗</a>
          </div>
          <div className="stats reveal">
            <div><strong><Counter to={12} /></strong><span>reels / month</span></div>
            <div><strong><Counter to={5} /></strong><span>reel trial pack</span></div>
            <div><strong><Counter to={4} /></strong><span>web projects</span></div>
            <div><strong>3D</strong><span>world inside</span></div>
          </div>
          <p className="hint reveal">⟲ Drag to rotate the island · Hover the orbs · Scroll to fly</p>
        </section>

        <Marquee />

        {/* REELS */}
        <section id="reels" className="section">
          <p className="kicker reveal">Short-form video</p>
          <KineticTitle words={[{ text: 'REELS' }, { text: 'that', cls: 'kt-serif' }, { text: 'STOP', cls: 'kt-red' }, { text: 'the scroll.' }]} />
          <ReelsSection placeholderHref={WHATSAPP} />
          <div className="price-row">
            <article className="price-card lift reveal">
              <p className="price-tag">Trial pack</p>
              <p className="price">₹2,000</p>
              <p>5 reels · hooks, captions, trending audio · 50% advance</p>
              <a className="btn primary lift" href={WHATSAPP}>Start trial ↗</a>
            </article>
            <article className="price-card featured lift reveal">
              <p className="price-tag">Monthly ⭐</p>
              <p className="price">₹6,000<span>/month</span></p>
              <p>12 reels a month · priority delivery · content ideas included</p>
              <a className="btn primary lift" href={WHATSAPP}>Go monthly ↗</a>
            </article>
          </div>
        </section>

        {/* BEFORE / AFTER — colour grade slider */}
        <section id="compare" className="section">
          <p className="kicker reveal">Before / After — colour grade</p>
          <KineticTitle words={[{ text: 'FLAT' }, { text: 'to', cls: 'kt-serif' }, { text: 'CINEMATIC.', cls: 'kt-red' }]} />
          <CompareSection />
        </section>

        {/* PROJECTS — his real project code, rebuilt as live mini-apps */}
        <section id="projects" className="section proj-section">
          <p className="kicker reveal">Selected projects · rebuilt live, play with them</p>
          <KineticTitle words={[{ text: 'DIGITAL' }, { text: 'ideas.', cls: 'kt-serif' }, { text: 'BEAUTIFULLY', cls: 'kt-outline' }, { text: 'built.' }]} />
          <ProjectsShowcase />
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="about-card reveal">
            <img src={profileSrc} alt="Aniket Bhati" loading="lazy" decoding="async" />
            <div>
              <p className="kicker">Behind the screen</p>
              <KineticTitle words={[{ text: 'A little' }, { text: 'about', cls: 'kt-serif' }, { text: 'ME.', cls: 'kt-red' }]} />
              <p>
                Front-end developer and reel editor who loves tactile, spatial
                interfaces — liquid glass, 3D worlds and edits with a heartbeat.
                Thoughtful design. Clean code. A little extra dimension.
              </p>
              <ul className="skills">
                <li>React · Three.js · GSAP</li>
                <li>HTML5 · CSS3 · JavaScript · Tailwind</li>
                <li>Python · Flask · MySQL</li>
                <li>Reel editing · Hooks · Captions</li>
              </ul>
            </div>
          </div>
        </section>

        <Marquee />

        {/* HIRE ME — form opens WhatsApp with a ready message */}
        <section id="hire" className="section">
          <p className="kicker reveal">Hire me</p>
          <KineticTitle words={[{ text: "LET'S" }, { text: 'work', cls: 'kt-serif' }, { text: 'TOGETHER.', cls: 'kt-red' }]} />
          <p className="hire-sub reveal">{content.hire.sub}</p>
          <HireSection />
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact">
          <p className="kicker reveal">Got a project or a reel to cut?</p>
          <KineticTitle words={[{ text: "LET'S" }, { text: 'make', cls: 'kt-serif' }, { text: 'SOMETHING', cls: 'kt-outline' }, { text: 'COOL.', cls: 'kt-red' }]} />
          <div className="cta-row reveal">
            <a className="btn primary lift" href={WHATSAPP}>WhatsApp ↗</a>
            <a className="btn ghost lift" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="btn ghost lift" href={`tel:+917827894172`}>{PHONE}</a>
            <a className="btn ghost lift" href={GITHUB}>GitHub ↗</a>
          </div>
          <p className="foot reveal">© {new Date().getFullYear()} Aniket Bhati · Built with React + Three.js · 🦂 Scorpio mode inside</p>
        </section>
      </main>
    </div>
  )
}
