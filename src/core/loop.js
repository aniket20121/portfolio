/* Single shared RAF loop. loop.add(fn(dt, t)) -> unsubscribe.
   dt clamped to 0.05s; pauses while the tab is hidden. */
const fns = new Set()
let raf = 0
let last = 0
let running = false

function frame(now) {
  raf = requestAnimationFrame(frame)
  const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016)
  last = now
  const t = now / 1000
  fns.forEach((fn) => fn(dt, t))
}
function start() {
  if (running || typeof document === 'undefined') return
  running = true
  last = 0
  raf = requestAnimationFrame(frame)
}
function stop() {
  running = false
  cancelAnimationFrame(raf)
}
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
    else if (fns.size) start()
  })
}

export const loop = {
  add(fn) {
    fns.add(fn)
    if (typeof document === 'undefined' || !document.hidden) start()
    return () => {
      fns.delete(fn)
      if (!fns.size) stop()
    }
  },
  get size() { return fns.size },
}
export default loop
