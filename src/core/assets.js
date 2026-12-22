import { useEffect, useState } from 'react'

/* Live deploy stores binary media as `<file>.b64` text (GitHub snapshot push
   cannot carry binaries), so resolve `assets/x.mp4` -> blob URL decoded from
   `assets/x.mp4.b64`. Falls back to the plain path when no .b64 exists
   (local dev, where public/assets holds the real files). */
const MIME = {
  mp4: 'video/mp4', mp3: 'audio/mpeg', jpg: 'image/jpeg', jpeg: 'image/jpeg',
  webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml',
}
const cache = new Map()

export function resolveAsset(src) {
  if (!src || src.startsWith('blob:') || src.startsWith('data:') || /^https?:/.test(src)) {
    return Promise.resolve(src)
  }
  if (!cache.has(src)) {
    cache.set(src, (async () => {
      try {
        const res = await fetch(`${src}.b64`)
        if (!res.ok) return src
        const b64 = (await res.text()).replace(/\s/g, '')
        const bin = atob(b64)
        const bytes = new Uint8Array(bin.length)
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
        const ext = src.split('.').pop().toLowerCase()
        return URL.createObjectURL(new Blob([bytes], { type: MIME[ext] || 'application/octet-stream' }))
      } catch {
        return src
      }
    })())
  }
  return cache.get(src)
}

export function useAsset(src, enabled = true) {
  const [url, setUrl] = useState(undefined)
  useEffect(() => {
    if (!enabled || !src) return undefined
    let alive = true
    resolveAsset(src).then((u) => { if (alive) setUrl(u) }).catch(() => {})
    return () => { alive = false }
  }, [src, enabled])
  return url
}
