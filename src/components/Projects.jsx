import { useEffect, useRef, useState } from 'react'

const LIVE = 'https://aniket20121.github.io/portfolio'

/* Real data ported from Aniket's own project code (portfolio-repo/projects/*) */

/* ---------- DHH music player (from projects/music.html) ---------- */
const TRACKS = [
  { id: 1, title: 'Baaz', artist: 'JJ47, TY & TA', emoji: '🌃', color: '#7f1d3a' },
  { id: 2, title: '4AM in Karachi', artist: 'TY & TA', emoji: '🎤', color: '#5b1030' },
  { id: 3, title: '3AM AT FALLS', artist: 'JJ47', emoji: '🌆', color: '#831843' },
  { id: 4, title: 'HEARTFELT', artist: 'Talha Yunus', emoji: '🔥', color: '#9f1239' },
  { id: 5, title: 'Holding On', artist: 'Talha Yunus', emoji: '⚡', color: '#701a35' },
  { id: 6, title: 'Madira', artist: 'Seedhe Maut (TBSM)', emoji: '🌙', color: '#581c3a' },
]
function MusicMini({ active }) {
  const [cur, setCur] = useState(1)
  const [playing, setPlaying] = useState(true)
  const [liked, setLiked] = useState([4])
  const track = TRACKS.find((t) => t.id === cur)
  const isPlaying = active && playing
  return (
    <div className="mini music-mini">
      <div className="mini-head">
        <span className="mini-logo">DHH<span>.</span></span>
        <span className="mini-pill">9 HIP HOP GANG</span>
      </div>
      <p className="music-hero">THIS IS <em>HIP HOP.</em></p>
      <p className="mini-sub">Authentic verses. Liquid beats. Pure underground grit.</p>
      <div className="track-list">
        {TRACKS.map((t) => (
          <button
            key={t.id}
            className={`track lift ${t.id === cur ? 'on' : ''}`}
            onClick={() => { setCur(t.id); setPlaying(true) }}
          >
            <span className="track-art" style={{ background: `linear-gradient(140deg, ${t.color}, #12040c)` }}>{t.emoji}</span>
            <span className="track-meta"><strong>{t.title}</strong><small>{t.artist}</small></span>
            {t.id === cur && isPlaying
              ? <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
              : <span className="track-play">▶</span>}
          </button>
        ))}
      </div>
      <div className="player-bar">
        <span className="track-art sm" style={{ background: `linear-gradient(140deg, ${track.color}, #12040c)` }}>{track.emoji}</span>
        <span className="track-meta"><strong>{track.title}</strong><small>{track.artist}</small></span>
        <span className="player-progress"><i className={isPlaying ? 'run' : ''} key={cur} /></span>
        <button
          className={`icon-btn lift ${liked.includes(cur) ? 'liked' : ''}`}
          aria-label="Like track"
          onClick={() => setLiked((l) => (l.includes(cur) ? l.filter((x) => x !== cur) : [...l, cur]))}
        >♥</button>
        <button className="play-btn lift" aria-label="Play or pause" onClick={() => setPlaying((p) => !p)}>
          {isPlaying ? '❚❚' : '▶'}
        </button>
      </div>
    </div>
  )
}

/* ---------- InstaGlass lounge (from projects/social.html) ---------- */
const MSGS = [
  { who: 'nova_07', text: 'yo this lounge is actually live?? 🔥', side: 'in' },
  { who: 'you', text: 'anonymous, no sign-up. just vibes ✨', side: 'out' },
  { who: 'krrish.wav', text: 'double-tap to send love ❤️', side: 'in' },
  { who: 'mira.exe', text: 'Aniket built this whole thing btw 🙌', side: 'in' },
  { who: 'you', text: 'scroll more, solar system next 🚀', side: 'out' },
]
function SocialMini({ active }) {
  const [shown, setShown] = useState(2)
  const [hearts, setHearts] = useState([])
  useEffect(() => {
    if (!active) return
    const iv = setInterval(() => setShown((s) => (s >= MSGS.length ? 2 : s + 1)), 1500)
    return () => clearInterval(iv)
  }, [active])
  const burst = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const id = Date.now() + Math.random()
    setHearts((h) => [...h.slice(-7), { id, x: e.clientX - r.left, y: e.clientY - r.top }])
    setTimeout(() => setHearts((h) => h.filter((x) => x.id !== id)), 1100)
  }
  return (
    <div className="mini social-mini" onDoubleClick={burst}>
      <div className="mini-head">
        <span className="mini-logo">InstaGlass<span>.</span></span>
        <span className="mini-pill live"><i /> Public Lounge · GLOBAL</span>
      </div>
      <p className="mini-sub">⚡ Anonymous by design — no login, no name, no phone. Double-tap anywhere ❤️</p>
      <div className="chat">
        {MSGS.slice(0, shown).map((m, i) => (
          <div key={i} className={`bubble ${m.side}`}>
            <small>@{m.who}</small>
            <p>{m.text}</p>
          </div>
        ))}
        <div className="typing" aria-hidden="true"><i /><i /><i /></div>
      </div>
      <div className="chat-input">
        <span>Message Public Lounge…</span>
        <button className="icon-btn lift" aria-label="Send heart" onClick={burst}>♥</button>
        <button className="play-btn lift" aria-label="Send">➤</button>
      </div>
      {hearts.map((h) => (
        <span key={h.id} className="heart-burst" style={{ left: h.x, top: h.y }} aria-hidden="true">❤️</span>
      ))}
    </div>
  )
}

/* ---------- Aniket Cart (full demo store: github.com/aniket20121/aniket-cart) ---------- */
const PRODUCTS = [
  { id: 1, name: 'Scorpio Hoodie', price: '₹1,499', emoji: '🦂', grad: 'linear-gradient(150deg,#7c2d12,#1c0a05)' },
  { id: 2, name: 'Liquid Glass Cap', price: '₹799', emoji: '🧢', grad: 'linear-gradient(150deg,#155e75,#04141c)' },
  { id: 3, name: 'DHH Vinyl Tee', price: '₹999', emoji: '🎧', grad: 'linear-gradient(150deg,#831843,#170310)' },
  { id: 4, name: 'Island Sneakers', price: '₹2,999', emoji: '👟', grad: 'linear-gradient(150deg,#14532d,#03150a)' },
]
function ShopMini() {
  const [cart, setCart] = useState(0)
  const [added, setAdded] = useState(0)
  const add = (id) => {
    setCart((c) => c + 1)
    setAdded(id)
    setTimeout(() => setAdded(0), 900)
  }
  return (
    <div className="mini shop-mini">
      <div className="mini-head">
        <span className="mini-logo">AniketCart<span>.</span></span>
        <span className={`cart-pill ${cart ? 'pop' : ''}`} key={cart}>🛒 Cart · {cart}</span>
      </div>
      <p className="mini-sub">A full demo store — 44 products, coupons, orders &amp; admin. Try the mini cart 👇</p>
      <div className="product-grid">
        {PRODUCTS.map((p) => (
          <article key={p.id} className="product lift">
            <div className="product-art" style={{ background: p.grad }}><span>{p.emoji}</span></div>
            <strong>{p.name}</strong>
            <div className="product-row">
              <span className="product-price">{p.price}</span>
              <button className={`add-btn lift ${added === p.id ? 'added' : ''}`} onClick={() => add(p.id)}>
                {added === p.id ? 'Added ✓' : 'Add +'}
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="shop-foot">
        <span>{cart ? `${cart} item${cart > 1 ? 's' : ''} in your cart` : 'Your cart is feeling light…'}</span>
        <a className="play-btn wide lift" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', whiteSpace: 'nowrap' }} href="https://github.com/aniket20121/aniket-cart">View on GitHub ↗</a>
      </div>
    </div>
  )
}

/* ---------- Solar system (from projects/explore-solar-system.html) ---------- */
const PLANETS = [
  { name: 'Mercury', r: 52, s: 7, c: '#b8a89a', d: 5 },
  { name: 'Venus', r: 76, s: 11, c: '#e8b87d', d: 8 },
  { name: 'Earth', r: 102, s: 12, c: '#4da6ff', d: 12 },
  { name: 'Mars', r: 128, s: 9, c: '#ff7a59', d: 16 },
  { name: 'Jupiter', r: 162, s: 24, c: '#e0b48c', d: 26 },
  { name: 'Saturn', r: 202, s: 20, c: '#f2d492', d: 38, ring: true },
]
function SolarMini({ active }) {
  const [speed, setSpeed] = useState(1)
  const [focus, setFocus] = useState('Earth')
  return (
    <div className="mini solar-mini">
      <div className="mini-head">
        <span className="mini-logo">Solar<span>.</span></span>
        <span className="mini-pill">Focused on {focus}</span>
      </div>
      <div className={`solar-stage ${active ? 'run' : ''}`} style={{ '--speed': speed }}>
        <span className="sun" aria-hidden="true" />
        {PLANETS.map((p) => (
          <span key={p.name} className="orbit" style={{ width: p.r * 2, height: p.r * 2, animationDuration: `${p.d / speed}s` }}>
            <button
              className={`planet lift ${focus === p.name ? 'on' : ''} ${p.ring ? 'ringed' : ''}`}
              style={{ width: p.s, height: p.s, background: `radial-gradient(circle at 32% 30%, #ffffffcc, ${p.c} 45%, #00000088)`, animationDuration: `${p.d / speed}s` }}
              aria-label={p.name}
              title={p.name}
              onClick={() => setFocus(p.name)}
            />
          </span>
        ))}
      </div>
      <div className="solar-controls">
        {[1, 2, 4].map((s) => (
          <button key={s} className={`chip lift ${speed === s ? 'on' : ''}`} onClick={() => setSpeed(s)}>{s}× speed</button>
        ))}
        <span className="mini-sub">Tap a planet · fly mode &amp; gravity sandbox in the full build 🚀</span>
      </div>
    </div>
  )
}

const PROJECTS = [
  {
    id: 'music', title: 'Music App', tag: 'DHH · Audio player', hue: '#f472b6',
    desc: 'His DHH — 9 Hip Hop Gang player, rebuilt live: real track list, likes, equalizer. Tap a track.',
    href: `${LIVE}/projects/music.html`, Mini: MusicMini,
  },
  {
    id: 'social', title: 'Social Media App', tag: 'InstaGlass · Public Lounge', hue: '#38bdf8',
    desc: 'Anonymous real-time lounge chat — no sign-up, random IDs, double-tap hearts. It is alive in here.',
    href: `${LIVE}/projects/social.html`, Mini: SocialMini,
  },
  {
    id: 'shop', title: 'Aniket Cart — Shopping App', tag: 'React · Cart · Orders · Admin', hue: '#fbbf24',
    desc: 'A full demo store: 44 products with search and filters, cart and coupons, COD + Razorpay test payments, order tracking and an admin panel.',
    href: 'https://github.com/aniket20121/aniket-cart', Mini: ShopMini,
  },
  {
    id: 'solar', title: 'Explore Solar System', tag: 'Interactive · 3D space', hue: '#a78bfa',
    desc: 'Orbiting planets from his solar-system sim. Change the speed, tap a planet to focus it.',
    href: `${LIVE}/projects/explore-solar-system.html`, Mini: SolarMini,
  },
]

/* Pinned scroll sequence: projects fly in one by one as you scroll */
export default function ProjectsShowcase() {
  const wrap = useRef()
  const [cp, setCp] = useState(0) // continuous position 0..n-1
  const [prog, setProg] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = wrap.current
      if (!el) return
      const total = el.offsetHeight - innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total)) : 0
      setProg(p)
      setCp(p * (PROJECTS.length - 1))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [])

  const jumpTo = (i) => {
    const el = wrap.current
    if (!el) return
    const total = el.offsetHeight - innerHeight
    scrollTo({ top: el.offsetTop + (i / (PROJECTS.length - 1)) * total, behavior: 'smooth' })
  }

  const active = Math.round(cp)
  return (
    <div className="proj-scroll" ref={wrap}>
      <div className="proj-sticky">
        <div className="proj-progress" aria-hidden="true"><i style={{ width: `${prog * 100}%` }} /></div>
        {PROJECTS.map((p, i) => {
          const d = i - cp
          const ad = Math.abs(d)
          const style = {
            '--hue': p.hue,
            transform: `translateY(${d * 52}vh) rotate(${d * -5}deg) scale(${1 - Math.min(0.22, ad * 0.14)})`,
            opacity: Math.max(0, 1 - ad * 1.12),
            zIndex: 10 - Math.round(ad * 2),
            pointerEvents: ad < 0.8 ? 'auto' : 'none',
            visibility: ad > 0.95 ? 'hidden' : 'visible',
          }
          return (
            <article key={p.id} className={`proj-panel ${i === active ? 'active' : ''}`} style={style} aria-hidden={i !== active}>
              <div className="proj-copy">
                <p className="proj-count">{String(i + 1).padStart(2, '0')} / 04</p>
                <p className="tag" style={{ color: p.hue }}>{p.tag}</p>
                <h3><a className="proj-title-link" href={p.href} tabIndex={i === active ? 0 : -1}>{p.title}</a></h3>
                <p className="proj-desc">{p.desc}</p>
                <a className="btn ghost lift proj-open-btn" href={p.href} tabIndex={i === active ? 0 : -1}>
                  Open full project ↗
                </a>
              </div>
              <div className="proj-device lift">
                <p.Mini active={i === active} />
                <a className="proj-open-chip" href={p.href} tabIndex={i === active ? 0 : -1} aria-label={`Open ${p.title}`}>
                  Open project ↗
                </a>
              </div>
            </article>
          )
        })}
        <div className="proj-dots" role="tablist" aria-label="Projects">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              className={`proj-dot lift ${i === active ? 'on' : ''}`}
              style={{ '--hue': p.hue }}
              onClick={() => jumpTo(i)}
              aria-label={`Go to ${p.title}`}
            >
              <span>{p.title}</span>
            </button>
          ))}
        </div>
        <p className="proj-hint">Keep scrolling — projects fly in one by one ↓</p>
      </div>
    </div>
  )
}
