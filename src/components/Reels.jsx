import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { reels, REEL_PLACEHOLDER } from '../config/reels.js'
import { resolveAsset, useAsset } from '../core/assets.js'

gsap.registerPlugin(Flip, ScrollTrigger)
const reduced = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(pointer: fine)').matches

/* only ONE reel video plays at a time, anywhere on the page */
let currentVideo = null
function claim(video) {
  if (currentVideo && currentVideo !== video) currentVideo.pause()
  currentVideo = video
}
function release(video) {
  if (currentVideo === video) currentVideo = null
}

function ReelCard({ reel, index, onOpen, cardRefs }) {
  const cardRef = useRef()
  const videoRef = useRef()
  const barRef = useRef()
  const intentRef = useRef()
  const [playing, setPlaying] = useState(false)

  const poster = useAsset(reel.poster)
  const play = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    claim(v)
    if (v.src) { v.play().catch(() => {}); return }
    resolveAsset(reel.src).then((u) => {
      if (videoRef.current === v && !v.src) v.src = u
      v.play().catch(() => {})
    }).catch(() => {})
  }, [reel.src])

  const pause = useCallback(() => {
    videoRef.current?.pause()
    if (videoRef.current) release(videoRef.current)
  }, [])

  /* touch: play when >=60% visible, pause when not */
  useEffect(() => {
    if (finePointer()) return
    const el = cardRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.intersectionRatio >= 0.6 ? play() : pause())),
      { threshold: [0, 0.6, 1] }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [play, pause])

  /* desktop hover: 120ms intent, tilt + glare via quickTo */
  const onEnter = (e) => {
    if (!finePointer()) return
    intentRef.current = setTimeout(play, 120)
    if (reduced()) return
    const card = cardRef.current
    gsap.to(card, { scale: 1.05, duration: 0.35, ease: 'power3.out', overwrite: 'auto' })
  }
  const onMove = (e) => {
    if (!finePointer() || reduced()) return
    const card = cardRef.current
    const r = card.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    card.style.setProperty('--gx', `${px * 100}%`)
    card.style.setProperty('--gy', `${py * 100}%`)
    gsap.to(card, {
      rotationY: (px - 0.5) * 20, // max ~10deg each way
      rotationX: (0.5 - py) * 20,
      transformPerspective: 900,
      duration: 0.4,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }
  const onLeave = () => {
    clearTimeout(intentRef.current)
    pause()
    if (reduced()) return
    gsap.to(cardRef.current, {
      rotationX: 0, rotationY: 0, scale: 1,
      duration: 0.8, ease: 'elastic.out(1, 0.6)', overwrite: 'auto',
    })
  }

  return (
    <article
      ref={(el) => { cardRef.current = el; cardRefs.current[reel.id] = el }}
      className={`reel2-card ${playing ? 'is-playing' : ''}`}
      data-reel={reel.id}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={() => onOpen(reel)}
      role="button"
      tabIndex={0}
      aria-label={`Play reel: ${reel.title}`}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(reel)}
    >
      <div className="reel2-border">
        <div className="reel2-phone">
          <span className="reel2-notch" aria-hidden="true" />
          <img className="reel2-poster" src={poster} alt="" loading="lazy" decoding="async" />
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            poster={poster}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => {
              const v = e.currentTarget
              if (barRef.current && v.duration)
                barRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`
            }}
          />
          <span className="reel2-glare" aria-hidden="true" />
          <span className="reel2-play" aria-hidden="true">▶</span>
          <span className="reel2-tag">{reel.tag} · {reel.duration}</span>
          <span className="reel2-progress"><i ref={barRef} /></span>
        </div>
      </div>
      <h3>{reel.title}</h3>
      <p>{reel.kind}</p>
    </article>
  )
}

function PlaceholderCard({ href }) {
  return (
    <a className="reel2-card reel2-placeholder" href={href}>
      <div className="reel2-border">
        <div className="reel2-phone reel2-empty">
          <span className="reel2-notch" aria-hidden="true" />
          <span className="reel2-plus" aria-hidden="true">+</span>
          <p>{REEL_PLACEHOLDER}</p>
        </div>
      </div>
      <h3>Your brand here</h3>
      <p>Send a clip — first test cut is free</p>
    </a>
  )
}

function ReelModal({ reel, onClose, modalRef }) {
  const videoRef = useRef()
  const modalSrc = useAsset(reel.src)
  const modalPoster = useAsset(reel.poster)
  const [muted, setMuted] = useState(true)
  const touchY = useRef(null)

  useEffect(() => {
    const v = videoRef.current
    if (v) { claim(v); v.play().catch(() => {}) }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      /* Esc stack: game/drive > dock popover > this player */
      if (document.querySelector('.dock-pop, .game-overlay, .drive-ui')) return
      onClose()
    }
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      removeEventListener('keydown', onKey)
      if (v) release(v)
    }
  }, [onClose])

  return (
    <div className="reel-modal" role="dialog" aria-modal="true" aria-label={reel.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={modalRef}
        className="reel-modal-frame"
        onTouchStart={(e) => { touchY.current = e.touches[0].clientY }}
        onTouchMove={(e) => {
          if (touchY.current != null && e.touches[0].clientY - touchY.current > 90) onClose()
        }}
      >
        <video ref={videoRef} src={modalSrc} poster={modalPoster} muted={muted} loop playsInline autoPlay />
        <div className="reel-modal-bar">
          <span>{reel.title}</span>
          <button type="button" aria-label={muted ? 'Unmute' : 'Mute'}
            onClick={() => setMuted((m) => !m)}>{muted ? '🔇' : '🔊'}</button>
          <button type="button" aria-label="Close player" onClick={onClose}>✕</button>
        </div>
      </div>
    </div>
  )
}

export default function ReelsSection({ placeholderHref }) {
  const gridRef = useRef()
  const cardRefs = useRef({})
  const modalRef = useRef()
  const [openReel, setOpenReel] = useState(null)
  const flipState = useRef(null)

  /* scroll entry stagger */
  useEffect(() => {
    if (reduced()) return
    const cards = gridRef.current?.querySelectorAll('.reel2-card')
    if (!cards?.length) return
    const tween = gsap.from(cards, {
      y: 60, rotationX: 12, opacity: 0, transformPerspective: 900,
      duration: 0.9, ease: 'expo.out', stagger: 0.1,
      scrollTrigger: { trigger: gridRef.current, start: 'top 82%' },
    })
    return () => { tween.scrollTrigger?.kill(); tween.kill() }
  }, [])

  const open = useCallback((reel) => {
    const card = cardRefs.current[reel.id]
    if (card && !reduced()) flipState.current = Flip.getState(card.querySelector('.reel2-phone'))
    setOpenReel(reel)
    requestAnimationFrame(() => {
      if (flipState.current && modalRef.current) {
        Flip.from(flipState.current, {
          targets: modalRef.current, duration: 0.6, ease: 'expo.out', absolute: true, scale: true,
        })
        flipState.current = null
      }
    })
  }, [])

  const close = useCallback(() => {
    const reel = openReel
    if (!reel) return
    const card = cardRefs.current[reel.id]
    if (modalRef.current && card && !reduced()) {
      const state = Flip.getState(modalRef.current)
      setOpenReel(null)
      requestAnimationFrame(() => {
        Flip.from(state, {
          targets: card.querySelector('.reel2-phone'),
          duration: 0.5, ease: 'expo.out', absolute: true, scale: true,
        })
      })
    } else {
      setOpenReel(null)
    }
  }, [openReel])

  return (
    <>
      <div ref={gridRef} className="reel2-grid">
        {reels.map((r, i) => (
          <ReelCard key={r.id} reel={r} index={i} onOpen={open} cardRefs={cardRefs} />
        ))}
        <PlaceholderCard href={placeholderHref} />
      </div>
      {openReel && <ReelModal reel={openReel} onClose={close} modalRef={modalRef} />}
    </>
  )
}
