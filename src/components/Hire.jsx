import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { content } from '../config/content.js'

const H = content.hire
const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function validUrl(v) {
  const s = v.trim()
  if (!s) return true
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`)
    return u.hostname.includes('.')
  } catch {
    return false
  }
}

export function buildHireMessage(f) {
  const lines = [
    'Hi Aniket, I found you through your portfolio.',
    `Name: ${f.name.trim()}`,
    `Service: ${f.service}`,
  ]
  if (f.budget) lines.push(`Budget: ${f.budget}`)
  if (f.deadline) lines.push(`Deadline: ${f.deadline}`)
  lines.push(`Details: ${f.details.trim()}`)
  if (f.reference.trim()) lines.push(`Reference: ${f.reference.trim()}`)
  return lines.join('\n')
}

function ChipGroup({ label, options, value, onPick, error, groupRef }) {
  return (
    <fieldset className="hire-field" ref={groupRef}>
      <legend className="hire-legend">{label}</legend>
      <div className="hire-chips" role="radiogroup" aria-label={label}>
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={value === opt}
            className={`hire-chip ${value === opt ? 'on' : ''}`}
            onClick={(e) => {
              onPick(value === opt ? '' : opt)
              if (!reduced()) {
                gsap.fromTo(e.currentTarget, { scale: 0.92 },
                  { scale: 1, duration: 0.45, ease: 'back.out(2.2)', clearProps: 'transform' })
              }
            }}
          >
            {opt}
          </button>
        ))}
      </div>
      {error && <p className="hire-error" role="alert">{error}</p>}
    </fieldset>
  )
}

export default function HireSection() {
  const [f, setF] = useState({ name: '', service: '', budget: '', deadline: '', details: '', reference: '' })
  const [errors, setErrors] = useState({})
  const [phase, setPhase] = useState('idle') // idle | spinner | check | done
  const [fallback, setFallback] = useState(null) // { link, message }
  const [copied, setCopied] = useState(false)
  const refs = useRef({})
  const submitRef = useRef()
  const confettiRef = useRef()
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const set = (k, v) => {
    setF((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const validateField = (k, val = f[k]) => {
    if (k === 'name') return val.trim() ? '' : H.errors.name
    if (k === 'service') return val ? '' : H.errors.service
    if (k === 'details') {
      const n = val.trim().length
      if (n < H.detailsMin) return H.errors.detailsShort
      if (val.length > H.detailsMax) return H.errors.detailsLong
      return ''
    }
    if (k === 'reference') return validUrl(val) ? '' : H.errors.reference
    return ''
  }

  const shake = (k) => {
    const el = refs.current[k]
    if (!el || reduced()) return
    gsap.fromTo(el, { x: 0 },
      { keyframes: [{ x: -6 }, { x: 6 }, { x: -4 }, { x: 4 }, { x: 0 }], duration: 0.4, ease: 'power2.out' })
  }

  const onBlur = (k) => {
    const err = validateField(k)
    setErrors((p) => ({ ...p, [k]: err || undefined }))
    if (err) shake(k)
  }

  /* magnetic submit (desktop, fine pointer only) */
  useEffect(() => {
    const el = submitRef.current
    if (!el || !window.matchMedia('(pointer: fine)').matches || reduced()) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })
    const move = (e) => {
      const r = el.getBoundingClientRect()
      xTo(gsap.utils.clamp(-10, 10, (e.clientX - (r.left + r.width / 2)) * 0.22))
      yTo(gsap.utils.clamp(-7, 7, (e.clientY - (r.top + r.height / 2)) * 0.3))
    }
    const leave = () => { xTo(0); yTo(0) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [])

  const confetti = () => {
    const box = confettiRef.current
    if (!box || reduced()) return
    const colors = ['#fb7185', '#5eead4', '#38bdf8', '#f9a8d4']
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('span')
      p.className = 'hire-confetti'
      p.style.background = colors[i % colors.length]
      box.appendChild(p)
      const ang = Math.random() * Math.PI * 2
      const dist = 70 + Math.random() * 130
      gsap.fromTo(p, { x: 0, y: 0, opacity: 1, scale: 1 },
        {
          x: Math.cos(ang) * dist, y: Math.sin(ang) * dist - 60,
          rotation: gsap.utils.random(-260, 260), opacity: 0, scale: gsap.utils.random(0.4, 1),
          duration: gsap.utils.random(0.7, 1.15), ease: 'power2.out', onComplete: () => p.remove(),
        })
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (phase !== 'idle') return
    /* ripple */
    const btn = submitRef.current
    if (btn && !reduced()) {
      const r = btn.getBoundingClientRect()
      const rip = document.createElement('span')
      rip.className = 'hire-ripple'
      rip.style.left = `${(e.clientX || r.left + r.width / 2) - r.left}px`
      rip.style.top = `${(e.clientY || r.top + r.height / 2) - r.top}px`
      btn.appendChild(rip)
      setTimeout(() => rip.remove(), 650)
    }
    const next = {}
    ;['name', 'service', 'details', 'reference'].forEach((k) => {
      const err = validateField(k)
      if (err) next[k] = err
    })
    setErrors(next)
    const firstBad = ['name', 'service', 'details', 'reference'].find((k) => next[k])
    if (firstBad) {
      Object.keys(next).forEach(shake)
      refs.current[firstBad]?.querySelector?.('input, textarea, button')?.focus?.()
      return
    }
    const message = buildHireMessage(f)
    const link = `https://wa.me/${H.whatsappNumber}?text=${encodeURIComponent(message)}`
    setFallback(null)
    setCopied(false)
    setPhase('spinner')
    timers.current.push(setTimeout(() => {
      setPhase('check')
      confetti()
      timers.current.push(setTimeout(() => {
        const win = window.open(link, '_blank', 'noopener')
        if (!win) setFallback({ link, message })
        setPhase('done')
        timers.current.push(setTimeout(() => setPhase('idle'), 2600))
      }, reduced() ? 60 : 560))
    }, reduced() ? 60 : 600))
  }

  const copyMessage = async () => {
    if (!fallback) return
    try {
      await navigator.clipboard.writeText(fallback.message)
      setCopied(true)
    } catch { /* clipboard unavailable: link still works */ }
  }

  const floatField = (k, { textarea = false, type = 'text', autoComplete, inputMode } = {}) => (
    <div className="hire-field" ref={(el) => (refs.current[k] = el)}>
      <div className={`hire-float ${f[k] ? 'filled' : ''} ${errors[k] ? 'bad' : ''}`}>
        {textarea ? (
          <textarea
            id={`hire-${k}`} rows={4} maxLength={H.detailsMax + 40}
            value={f[k]} placeholder={H.placeholders.details}
            aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `hire-${k}-err` : undefined}
            onChange={(e) => set(k, e.target.value)} onBlur={() => onBlur(k)}
          />
        ) : (
          <input
            id={`hire-${k}`} type={type} autoComplete={autoComplete} inputMode={inputMode}
            value={f[k]} placeholder={k === 'reference' ? H.placeholders.reference : ' '}
            aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `hire-${k}-err` : undefined}
            onChange={(e) => set(k, e.target.value)} onBlur={() => onBlur(k)}
          />
        )}
        <label htmlFor={`hire-${k}`}>{H.labels[k]}{k === 'name' || k === 'details' ? ' *' : ''}</label>
        <span className="hire-ring" aria-hidden="true" />
      </div>
      {k === 'details' && (
        <p className={`hire-count ${f.details.length > H.detailsMax ? 'over' : ''}`}>
          {f.details.length} / {H.detailsMax}
        </p>
      )}
      {errors[k] && <p className="hire-error" id={`hire-${k}-err`} role="alert">{errors[k]}</p>}
    </div>
  )

  return (
    <form className="hire-card reveal" onSubmit={onSubmit} noValidate>
      <div className="hire-grid">
        {floatField('name', { autoComplete: 'name' })}
        <div ref={(el) => (refs.current.service = el)}>
          <ChipGroup
            label={`${H.labels.service} *`} options={H.services} value={f.service}
            error={errors.service}
            onPick={(v) => { set('service', v); if (v) setErrors((p) => ({ ...p, service: undefined })) }}
          />
        </div>
        <ChipGroup label={H.labels.budget} options={H.budgets} value={f.budget}
          onPick={(v) => set('budget', v)} />
        <ChipGroup label={H.labels.deadline} options={H.deadlines} value={f.deadline}
          onPick={(v) => set('deadline', v)} />
        <div className="hire-wide">{floatField('details', { textarea: true })}</div>
        <div className="hire-wide">{floatField('reference', { type: 'url', autoComplete: 'url', inputMode: 'url' })}</div>
      </div>

      <div className="hire-submit-wrap">
        <span className="hire-confetti-box" ref={confettiRef} aria-hidden="true" />
        <button
          ref={submitRef} type="submit" className="hire-submit lift"
          disabled={phase === 'spinner' || phase === 'check'}
          aria-live="polite"
        >
          {phase === 'spinner' && <span className="hire-spinner" aria-hidden="true" />}
          {(phase === 'check' || phase === 'done') && (
            <svg className="hire-check" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12.5 L9.5 18 L20 6.5" fill="none" strokeWidth="3"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {phase === 'idle' && H.submit}
          {phase === 'spinner' && H.sending}
          {(phase === 'check' || phase === 'done') && H.sent}
        </button>
      </div>

      {fallback && (
        <div className="hire-fallback" role="alert">
          <p>{H.blocked}</p>
          <div className="cta-row">
            <a className="btn primary lift" href={fallback.link}>
              {H.openWhatsapp} ↗
            </a>
            <button type="button" className="btn ghost lift" onClick={copyMessage}>
              {copied ? H.copied : H.copyMessage}
            </button>
          </div>
        </div>
      )}
    </form>
  )
}
