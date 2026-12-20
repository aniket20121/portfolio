import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles, Stars, Line, Html } from '@react-three/drei'
import * as THREE from 'three'
import { avatar, reducedMotion } from '../core/avatar.js'
import { poseFor } from '../core/avatarPose.js'
import { audio } from '../core/audio.js'
import { appStore, useAppState } from '../core/state.js'
import WeatherFX from './Weather.jsx'
const Drive = lazy(() => import('./Drive.jsx')) // Step 8: car + cannon-es, lazy
import { env, weatherRegistry } from '../core/weather.js'

const PALETTES = {
  ghibli: {
    fog: '#0d1b3e', hemiSky: '#cfe8ff', hemiGround: '#24402e',
    sun: '#ffe0ae', accent: '#5eead4', sparkle: '#ffe9b0', constel: 0.35,
    cloudLit: '#d7e5f7', cloudMid: '#93aed6', cloudShade: '#4d6288',
    leaf: ['#2e7d4f', '#3a9a63', '#57b877', '#1f6b43', '#7cc98f'],
    grass: '#3d9957', water: '#2b7fb8',
  },
  scorpio: {
    fog: '#22060f', hemiSky: '#ffb4a2', hemiGround: '#33101c',
    sun: '#ff8f66', accent: '#fb7185', sparkle: '#ffb199', constel: 1,
    cloudLit: '#eda98d', cloudMid: '#7a3a4c', cloudShade: '#3a1826',
    leaf: ['#8a4a5e', '#a55a70', '#c2707f', '#6e3549', '#d18a94'],
    grass: '#7a5560', water: '#7a2b3f',
  },
}

/* ---------- procedural canvas textures ---------- */
function canvasTex(size, draw, repeat = 1) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  draw(c.getContext('2d'), size)
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(repeat, repeat)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}
// deterministic pseudo-random so the island looks the same every load
function rng(seed) {
  let s = seed
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
}

function makeTextures() {
  const r = rng(12345)
  const grass = canvasTex(512, (g, s) => {
    g.fillStyle = '#2f7d47'; g.fillRect(0, 0, s, s)
    for (let i = 0; i < 9000; i++) {
      const x = r() * s, y = r() * s, h = 4 + r() * 9
      g.strokeStyle = ['#3d9957', '#57b877', '#256b3c', '#7cc98f', '#2e8b57'][i % 5]
      g.globalAlpha = 0.5 + r() * 0.5; g.lineWidth = 1.4
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 4, y - h); g.stroke()
    }
    g.globalAlpha = 1
    for (let i = 0; i < 260; i++) { // clover / light flecks
      g.fillStyle = r() > 0.5 ? '#8fd6a0' : '#1f5c34'
      g.beginPath(); g.arc(r() * s, r() * s, 1 + r() * 2.4, 0, 7); g.fill()
    }
  }, 5)
  const bark = canvasTex(256, (g, s) => {
    g.fillStyle = '#5a4130'; g.fillRect(0, 0, s, s)
    for (let i = 0; i < 130; i++) {
      const x = r() * s
      g.strokeStyle = ['#3e2b1f', '#6e5138', '#7d5f42', '#2f2016'][i % 4]
      g.lineWidth = 1 + r() * 4; g.globalAlpha = 0.55 + r() * 0.45
      g.beginPath(); g.moveTo(x, -10)
      g.bezierCurveTo(x + (r() - 0.5) * 22, s * 0.33, x + (r() - 0.5) * 22, s * 0.66, x + (r() - 0.5) * 14, s + 10)
      g.stroke()
    }
    g.globalAlpha = 0.8
    for (let i = 0; i < 14; i++) { // knots
      const x = r() * s, y = r() * s
      g.strokeStyle = '#33241a'; g.lineWidth = 2
      g.beginPath(); g.ellipse(x, y, 3 + r() * 4, 5 + r() * 7, 0, 0, 7); g.stroke()
    }
    g.globalAlpha = 1
  }, 2)
  const rock = canvasTex(512, (g, s) => {
    g.fillStyle = '#6f6156'; g.fillRect(0, 0, s, s)
    for (let i = 0; i < 2400; i++) {
      g.fillStyle = ['#7d6f61', '#5d5045', '#8a7a68', '#4e4238', '#96836c'][i % 5]
      g.globalAlpha = 0.35 + r() * 0.5
      g.beginPath()
      g.ellipse(r() * s, r() * s, 4 + r() * 26, 3 + r() * 14, r() * 3, 0, 7)
      g.fill()
    }
    g.globalAlpha = 0.5; g.strokeStyle = '#3d332a'
    for (let i = 0; i < 46; i++) { // cracks
      let x = r() * s, y = r() * s
      g.lineWidth = 0.8 + r() * 1.4; g.beginPath(); g.moveTo(x, y)
      for (let j = 0; j < 5; j++) { x += (r() - 0.5) * 60; y += r() * 44; g.lineTo(x, y) }
      g.stroke()
    }
    g.globalAlpha = 1
  }, 3)
  const cloudPuff = canvasTex(256, (g, s) => {
    g.clearRect(0, 0, s, s)
    for (let i = 0; i < 46; i++) {
      const a = r() * Math.PI * 2, d = Math.pow(r(), 1.6) * s * 0.3
      const x = s / 2 + Math.cos(a) * d * 1.25, y = s / 2 + Math.sin(a) * d * 0.72
      const rad = s * (0.09 + r() * 0.17)
      const grad = g.createRadialGradient(x, y - rad * 0.25, 0, x, y, rad)
      grad.addColorStop(0, 'rgba(255,255,255,0.55)')
      grad.addColorStop(0.55, 'rgba(255,255,255,0.28)')
      grad.addColorStop(1, 'rgba(255,255,255,0)')
      g.fillStyle = grad
      g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill()
    }
  })
  cloudPuff.wrapS = cloudPuff.wrapT = THREE.ClampToEdgeWrapping
  const water = canvasTex(256, (g, s) => {
    g.fillStyle = '#1d5f8a'; g.fillRect(0, 0, s, s)
    for (let i = 0; i < 320; i++) {
      g.strokeStyle = r() > 0.6 ? '#bfe8ff' : '#3d94c4'
      g.globalAlpha = 0.12 + r() * 0.4; g.lineWidth = 1 + r() * 2
      const x = r() * s, y = r() * s, w = 8 + r() * 42
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 3 - r() * 4, x + w, y); g.stroke()
    }
    g.globalAlpha = 1
  }, 2)
  const leaf = canvasTex(256, (g, s2) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, s2, s2)
    for (let i = 0; i < 2600; i++) {
      const x = r() * s2, y = r() * s2, a = r() * Math.PI
      g.save(); g.translate(x, y); g.rotate(a)
      g.fillStyle = ['#d9e8d2', '#b9d3ae', '#eef6e6', '#9dbf95'][i % 4]
      g.globalAlpha = 0.5 + r() * 0.5
      g.beginPath(); g.ellipse(0, 0, 2 + r() * 4.5, 1.2 + r() * 2, 0, 0, 7); g.fill()
      g.restore()
    }
    g.globalAlpha = 1
  }, 2)
  return { grass, bark, rock, cloudPuff, water, leaf }
}
let TEX = null
function textures() { if (!TEX) TEX = makeTextures(); return TEX }

/* ---------- Chibi avatar (primitives + pivots, Step 4 path C) ---------- */
const IDLE_POSE = {
  rootX: 0, rootY: 0, rootRotY: 0, squashY: 1, squashXZ: 1,
  hipZ: 0, bodyX: 0, bodyZ: 0, chest: 1,
  armLx: 0, armLz: -0.18, foreLz: -0.08,
  armRx: 0, armRz: 0.18, foreRz: 0.08,
  headX: 0, headY: 0, headZ: 0,
}
function Avatar({ scorpio, scrollRef }) {
  const root = useRef()
  const body = useRef()
  const chest = useRef()
  const armR = useRef()
  const armL = useRef()
  const foreR = useRef()
  const foreL = useRef()
  const head = useRef()
  const eyeL = useRef()
  const eyeR = useRef()
  const dust = useRef()
  const skin = '#f0bd93'
  const hair = '#2b211c'
  const pose = useRef({ ...IDLE_POSE })
  const blink = useRef({ next: 1.6, until: 0 })
  const nextRandom = useRef(9 + Math.random() * 6)
  const greeted = useRef(false)
  const downAt = useRef(null)
  const tmpV = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ clock, pointer, camera, size }, delta) => {
    const t = clock.elapsedTime
    const dt = Math.min(0.05, delta)
    const reduced = reducedMotion()

    /* greeting wave shortly after load */
    if (!greeted.current && t > 1.4) {
      greeted.current = true
      avatar.play('wave')
    }

    const cur = avatar.tick()
    /* random idle life every 8-15s while idle near the hero */
    if (!cur && !reduced && !document.hidden && (scrollRef?.current ?? 0) < 0.25 && t > nextRandom.current) {
      avatar.random()
      nextRandom.current = t + 8 + Math.random() * 7
    }
    if (cur) nextRandom.current = Math.max(nextRandom.current, t + 8)

    /* idle life: breathing, weight shift, head follows pointer */
    const idle = {
      ...IDLE_POSE,
      rootX: Math.sin(t * 0.45) * 0.04,
      rootY: Math.sin(t * 1.6) * 0.035,
      rootRotY: Math.sin(t * 0.5) * 0.1,
      bodyZ: Math.sin(t * 0.45) * 0.025,
      chest: 1 + Math.sin(t * Math.PI * 2 * 0.25) * 0.01,
      armLz: -0.18 + Math.sin(t * 1.6) * 0.05,
      armRz: 0.18 + Math.sin(t * 1.6 + 0.6) * 0.05,
      headY: pointer.x * 0.61, // ±35°
      headX: -pointer.y * 0.26, // ±15°
      headZ: Math.sin(t * 0.8) * 0.04,
    }
    let target = idle
    if (cur) {
      const over = poseFor(cur.name, avatar.elapsed(), t, { beatPhase: avatar.beatPhase() })
      if (reduced) {
        for (const k of Object.keys(over)) {
          if (typeof over[k] === 'number' && k in IDLE_POSE) {
            over[k] = IDLE_POSE[k] + (over[k] - IDLE_POSE[k]) * 0.3
          }
        }
      }
      target = { ...idle, ...over }
      /* keep some head-follow during actions unless the action owns the head */
      if (!('headY' in over)) target.headY = idle.headY * 0.6
      if (!('headX' in over)) target.headX = idle.headX * 0.6
    }
    if (avatar.getState().talking) target.headX += Math.sin(t * 14) * 0.045

    /* ~0.25s crossfade blend toward target pose */
    const blend = 1 - Math.exp(-dt * 13)
    const P = pose.current
    for (const k of Object.keys(IDLE_POSE)) {
      if (k === 'rootRotY' && cur?.name === 'spin') { P[k] = target[k]; continue }
      P[k] += (target[k] - P[k]) * blend
    }
    if (!cur || cur.name !== 'spin') P.rootRotY %= Math.PI * 2

    root.current.position.set(P.rootX, 0.02 + P.rootY, 0.35)
    root.current.rotation.y = P.rootRotY
    root.current.scale.set(P.squashXZ, P.squashY, P.squashXZ)
    body.current.rotation.set(P.bodyX, 0, P.hipZ + P.bodyZ)
    chest.current.scale.setScalar(P.chest)
    armL.current.rotation.set(P.armLx, 0, P.armLz)
    armR.current.rotation.set(P.armRx, 0, P.armRz)
    foreL.current.rotation.z = P.foreLz
    foreR.current.rotation.z = P.foreRz
    head.current.rotation.set(P.headX, P.headY, P.headZ)

    /* blink every 2-5s */
    if (t > blink.current.next) {
      blink.current.until = t + 0.13
      blink.current.next = t + 2 + Math.random() * 3
    }
    const eyeScale = t < blink.current.until ? 0.12 : 1
    if (eyeL.current) eyeL.current.scale.y += (eyeScale - eyeL.current.scale.y) * 0.55
    if (eyeR.current) eyeR.current.scale.y += (eyeScale - eyeR.current.scale.y) * 0.55

    /* jump landing: dust puff + camera nudge */
    const jumping = cur?.name === 'jump'
    const je = jumping ? avatar.elapsed() : 99
    if (dust.current) {
      const f = jumping && je > 0.82 && je < 1.25 ? (je - 0.82) / 0.43 : 0
      dust.current.visible = f > 0 && !reduced
      if (f > 0) {
        dust.current.scale.setScalar(0.5 + f * 1.5)
        dust.current.children.forEach((m, i) => {
          m.material.opacity = 0.5 * (1 - f)
          m.position.y = 0.05 + f * (0.12 + (i % 3) * 0.05)
        })
      }
    }
    avatar.jumpNudge = jumping && je > 0.82 && je < 1.05 && !reduced
      ? Math.sin(((je - 0.82) / 0.23) * Math.PI) * 0.05
      : 0

    /* project head to screen for the speech bubble */
    head.current.getWorldPosition(tmpV)
    tmpV.y += 0.62
    tmpV.project(camera)
    avatar.headScreen.x = ((tmpV.x + 1) / 2) * size.width
    avatar.headScreen.y = ((1 - tmpV.y) / 2) * size.height
    avatar.headScreen.visible = tmpV.z < 1 && (scrollRef?.current ?? 0) < 0.3
  })

  const onDown = (e) => {
    downAt.current = { x: e.clientX ?? e.nativeEvent?.clientX ?? 0, y: e.clientY ?? e.nativeEvent?.clientY ?? 0, t: performance.now() }
  }
  const onUp = (e) => {
    const d = downAt.current
    downAt.current = null
    if (!d) return
    const x = e.clientX ?? e.nativeEvent?.clientX ?? 0
    const y = e.clientY ?? e.nativeEvent?.clientY ?? 0
    if (Math.hypot(x - d.x, y - d.y) > 7 || performance.now() - d.t > 450) return // was a drag-rotate
    e.stopPropagation()
    avatar.random()
    avatar.speak()
  }

  const cast = { castShadow: true }
  const Arm = ({ side, armRef, foreRef }) => (
    <group ref={armRef} position={[side * 0.38, 1.34, 0]}>
      <mesh {...cast} position={[0, -0.2, 0]}>
        <capsuleGeometry args={[0.115, 0.26, 6, 14]} />
        <meshStandardMaterial color="#171a21" roughness={0.65} />
      </mesh>
      <group ref={foreRef} position={[0, -0.44, 0]}>
        <mesh {...cast} position={[0, -0.13, 0]}>
          <capsuleGeometry args={[0.1, 0.18, 6, 14]} />
          <meshStandardMaterial color="#171a21" roughness={0.65} />
        </mesh>
        <mesh position={[0, -0.32, 0]}>
          <sphereGeometry args={[0.105, 16, 16]} />
          <meshStandardMaterial color={skin} roughness={0.6} />
        </mesh>
      </group>
    </group>
  )

  return (
    <group ref={root} position={[0, 0.02, 0.35]}>
      {/* generous invisible tap target */}
      <mesh position={[0, 1.15, 0]} onPointerDown={onDown} onPointerUp={onUp}>
        <sphereGeometry args={[0.85, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {[-0.17, 0.17].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh {...cast} position={[0, 0.42, 0]}>
            <capsuleGeometry args={[0.145, 0.42, 6, 14]} />
            <meshStandardMaterial color="#454e5e" roughness={0.9} />
          </mesh>
          <mesh {...cast} position={[0, 0.07, 0.07]} rotation={[Math.PI / 2.25, 0, 0]}>
            <capsuleGeometry args={[0.115, 0.16, 6, 14]} />
            <meshPhysicalMaterial color="#f8fafc" roughness={0.35} clearcoat={0.5} />
          </mesh>
          <mesh position={[0, 0.115, 0.02]}>
            <boxGeometry args={[0.2, 0.05, 0.3]} />
            <meshStandardMaterial color={scorpio ? '#fb7185' : '#14b8a6'} roughness={0.5} />
          </mesh>
        </group>
      ))}
      <group ref={body} position={[0, 0.72, 0]}>
        <group position={[0, -0.72, 0]}>
          <group ref={chest} position={[0, 1.08, 0]}>
            <mesh {...cast}>
              <capsuleGeometry args={[0.36, 0.42, 8, 20]} />
              <meshPhysicalMaterial color="#171a21" roughness={0.55} sheen={0.25} sheenColor="#7d8aa5" />
            </mesh>
            <mesh position={[0, 0, 0.24]} scale={[0.58, 1.02, 0.5]}>
              <sphereGeometry args={[0.35, 24, 24]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.3, 0.3]}>
              <boxGeometry args={[0.36, 0.07, 0.1]} />
              <meshStandardMaterial color={scorpio ? '#fb7185' : '#5eead4'} emissive={scorpio ? '#fb7185' : '#5eead4'} emissiveIntensity={0.35} roughness={0.4} />
            </mesh>
          </group>
          <Arm side={-1} armRef={armL} foreRef={foreL} />
          <Arm side={1} armRef={armR} foreRef={foreR} />
          <group ref={head} position={[0, 1.86, 0]}>
            <mesh {...cast} scale={[1, 0.96, 0.94]}>
              <sphereGeometry args={[0.44, 32, 32]} />
              <meshPhysicalMaterial color={skin} roughness={0.55} sheen={0.4} sheenColor="#ffd9b0" />
            </mesh>
            {[-0.43, 0.43].map((x) => (
              <mesh key={x} position={[x, -0.02, 0]} scale={[0.45, 0.7, 0.6]}>
                <sphereGeometry args={[0.13, 14, 14]} />
                <meshStandardMaterial color={skin} roughness={0.65} />
              </mesh>
            ))}
            <mesh position={[-0.46, -0.17, 0.02]} rotation={[0, Math.PI / 2.4, 0]}>
              <torusGeometry args={[0.055, 0.016, 10, 24]} />
              <meshStandardMaterial color="#f5c451" metalness={0.95} roughness={0.18} />
            </mesh>
            <mesh position={[0, 0.13, -0.07]} scale={[1.04, 0.92, 1.02]}>
              <sphereGeometry args={[0.455, 32, 32]} />
              <meshPhysicalMaterial color={hair} roughness={0.75} sheen={0.8} sheenColor="#8a6a4f" />
            </mesh>
            {[-0.3, -0.15, 0.15, 0.3].map((x, i) => (
              <mesh key={x} position={[x, 0.3 - Math.abs(x) * 0.22, 0.33]} scale={[1, 0.75, 0.7]}>
                <sphereGeometry args={[0.15 - (i % 2) * 0.02, 18, 18]} />
                <meshStandardMaterial color={hair} roughness={0.8} />
              </mesh>
            ))}
            {[-0.42, 0.42].map((x) => (
              <mesh key={x} position={[x, 0.02, 0.08]}>
                <capsuleGeometry args={[0.09, 0.3, 6, 12]} />
                <meshStandardMaterial color={hair} roughness={0.8} />
              </mesh>
            ))}
            {[-0.155, 0.155].map((x) => (
              <group key={x}>
                <group ref={x < 0 ? eyeL : eyeR} position={[x, 0.02, 0.4]}>
                  <mesh scale={[0.75, 1.25, 0.4]}>
                    <sphereGeometry args={[0.052, 16, 16]} />
                    <meshStandardMaterial color="#241a14" roughness={0.25} />
                  </mesh>
                  <mesh position={[0.018, 0.033, 0.035]}>
                    <sphereGeometry args={[0.016, 10, 10]} />
                    <meshBasicMaterial color="#ffffff" />
                  </mesh>
                </group>
                <mesh position={[x, 0.16, 0.4]} rotation={[0, 0, x < 0 ? 0.12 : -0.12]}>
                  <boxGeometry args={[0.14, 0.032, 0.03]} />
                  <meshStandardMaterial color={hair} roughness={0.8} />
                </mesh>
                <mesh position={[x * 1.85, -0.12, 0.36]} scale={[1, 0.55, 0.3]}>
                  <sphereGeometry args={[0.075, 14, 14]} />
                  <meshStandardMaterial color="#f49b8a" transparent opacity={0.55} roughness={1} />
                </mesh>
              </group>
            ))}
            <mesh position={[0, -0.07, 0.43]} scale={[0.7, 0.9, 0.6]}>
              <sphereGeometry args={[0.035, 12, 12]} />
              <meshStandardMaterial color="#e0a878" roughness={0.7} />
            </mesh>
            <mesh position={[0, -0.14, 0.4]} rotation={[0.15, 0, Math.PI]}>
              <torusGeometry args={[0.085, 0.016, 8, 24, Math.PI * 0.85]} />
              <meshStandardMaterial color="#8a4b38" roughness={0.6} />
            </mesh>
            <mesh position={[0, -0.33, 0.3]} scale={[1, 0.7, 0.55]}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial color={hair} transparent opacity={0.75} roughness={0.9} />
            </mesh>
          </group>
        </group>
      </group>
      {/* landing dust */}
      <group ref={dust} position={[0, 0.02, 0.1]} visible={false}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * 0.42, 0.05, Math.sin(a) * 0.42]}>
              <sphereGeometry args={[0.11, 10, 10]} />
              <meshStandardMaterial color="#e8dcc8" transparent opacity={0} roughness={1} depthWrite={false} />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}

/* ---------- Realistic tree: branching trunk + layered leaf clusters ---------- */
function Tree({ position, scale = 1, pal, seed = 1, swayPhase = 0 }) {
  const tex = textures()
  const canopy = useRef()
  const { branches, leaves } = useMemo(() => {
    const r = rng(seed * 977 + 13)
    const branches = []
    const tips = []
    const grow = (from, dir, len, rad, depth) => {
      const to = from.clone().add(dir.clone().multiplyScalar(len))
      branches.push({ from, to, rad })
      if (depth === 0) { tips.push(to); return }
      const n = depth === 3 ? 3 : 2
      for (let i = 0; i < n; i++) {
        const d = dir.clone()
        d.x += (r() - 0.5) * 0.95; d.z += (r() - 0.5) * 0.95; d.y += r() * 0.35
        d.normalize()
        grow(to, d, len * (0.62 + r() * 0.18), rad * 0.62, depth - 1)
      }
      if (depth <= 2) tips.push(to)
    }
    grow(new THREE.Vector3(0, 0, 0), new THREE.Vector3((r() - 0.5) * 0.16, 1, (r() - 0.5) * 0.16).normalize(), 0.62, 0.085, 3)
    const leaves = []
    tips.forEach((tip) => {
      const count = 5 + Math.floor(r() * 4)
      for (let i = 0; i < count; i++) {
        leaves.push({
          p: [tip.x + (r() - 0.5) * 0.42, tip.y + (r() - 0.5) * 0.3 + 0.08, tip.z + (r() - 0.5) * 0.42],
          s: 0.13 + r() * 0.15,
          c: Math.floor(r() * 5),
          rot: [r() * 3, r() * 3, r() * 3],
          squash: 0.68 + r() * 0.3,
        })
      }
    })
    return { branches, leaves }
  }, [seed])

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    canopy.current.rotation.z = Math.sin(t * 0.9 + swayPhase) * 0.022 + pointer.x * 0.018
    canopy.current.rotation.x = Math.cos(t * 0.7 + swayPhase) * 0.016 - pointer.y * 0.012
  })

  return (
    <group position={position} scale={scale}>
      {branches.map((b, i) => {
        const mid = b.from.clone().add(b.to).multiplyScalar(0.5)
        const dir = b.to.clone().sub(b.from)
        const len = dir.length()
        const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
        return (
          <mesh key={i} position={mid} quaternion={quat} castShadow>
            <cylinderGeometry args={[b.rad * 0.68, b.rad, len, 7]} />
            <meshStandardMaterial map={tex.bark} bumpMap={tex.bark} bumpScale={0.6} color="#a8846a" roughness={1} />
          </mesh>
        )
      })}
      <group ref={canopy} position={[0, 0.55, 0]}>
        <group position={[0, -0.55, 0]}>
          {leaves.map((l, i) => (
            <mesh key={i} position={l.p} rotation={l.rot} scale={[1.15, l.squash, 1.15]} castShadow>
              <icosahedronGeometry args={[l.s, 1]} />
              <meshStandardMaterial map={tex.leaf} bumpMap={tex.leaf} bumpScale={0.25} color={pal.leaf[l.c]} roughness={0.92} flatShading />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}

/* ---------- Grass blades + flowers (instanced) ---------- */
function GroundCover({ pal, scorpio }) {
  const blades = useRef()
  const flowers = useRef()
  const N = 850
  const F = 90
  useMemo(() => {}, [])
  const bladeData = useMemo(() => {
    const r = rng(4242)
    return Array.from({ length: N }, () => {
      const a = r() * Math.PI * 2
      const rad = Math.sqrt(r()) * 2.45
      return { x: Math.cos(a) * rad, z: Math.sin(a) * rad, s: 0.6 + r() * 1.1, rot: r() * Math.PI, lean: (r() - 0.5) * 0.5, c: r() }
    })
  }, [])
  const flowerData = useMemo(() => {
    const r = rng(777)
    return Array.from({ length: F }, () => {
      const a = r() * Math.PI * 2
      const rad = 0.7 + Math.sqrt(r()) * 1.8
      return { x: Math.cos(a) * rad, z: Math.sin(a) * rad, s: 0.7 + r() * 0.8, c: Math.floor(r() * 4) }
    })
  }, [])

  useFrame(({ clock }) => {
    if (!blades.current) return
    const t = clock.elapsedTime
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const e = new THREE.Euler()
    const v = new THREE.Vector3()
    const sc = new THREE.Vector3()
    for (let i = 0; i < N; i++) {
      const b = bladeData[i]
      const sway = Math.sin(t * 1.8 + b.x * 2.2 + b.z * 1.7) * 0.16
      e.set(b.lean + sway, b.rot, sway * 0.6)
      q.setFromEuler(e)
      v.set(b.x, 0.1, b.z)
      sc.set(b.s, b.s, b.s)
      m.compose(v, q, sc)
      blades.current.setMatrixAt(i, m)
    }
    blades.current.instanceMatrix.needsUpdate = true
  })

  const setFlowers = (mesh) => {
    if (!mesh || mesh.userData.done) return
    mesh.userData.done = true
    const m = new THREE.Matrix4()
    const cols = ['#fda4af', '#fde68a', '#ffffff', '#c4b5fd']
    flowerData.forEach((f, i) => {
      m.makeScale(f.s, f.s, f.s).setPosition(f.x, 0.13, f.z)
      mesh.setMatrixAt(i, m)
      mesh.setColorAt(i, new THREE.Color(scorpio ? '#fda4af' : cols[f.c]))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }
  const setBladeColors = (mesh) => {
    if (!mesh || mesh.userData.colored) return
    mesh.userData.colored = true
    const base = new THREE.Color(pal.grass)
    const light = new THREE.Color('#8fd6a0')
    bladeData.forEach((b, i) => mesh.setColorAt(i, base.clone().lerp(light, b.c * 0.8)))
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }

  return (
    <group>
      <instancedMesh key={`b-${scorpio}`} ref={(m) => { blades.current = m; setBladeColors(m) }} args={[undefined, undefined, N]} frustumCulled={false}>
        <coneGeometry args={[0.016, 0.17, 4]} />
        <meshStandardMaterial roughness={0.9} />
      </instancedMesh>
      <instancedMesh key={`f-${scorpio}`} ref={setFlowers} args={[undefined, undefined, F]} frustumCulled={false}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial roughness={0.6} emissive="#ffffff" emissiveIntensity={0.12} />
      </instancedMesh>
    </group>
  )
}

/* ---------- Pond with animated water + ripples ---------- */
function Pond({ pal }) {
  const tex = textures()
  const water = useRef()
  const rings = useRef([])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    tex.water.offset.set(t * 0.014, t * 0.008)
    rings.current.forEach((ring, i) => {
      if (!ring) return
      const f = ((t * 0.32 + i / 3) % 1)
      ring.scale.setScalar(0.25 + f * 1.5)
      ring.material.opacity = 0.4 * (1 - f)
    })
  })
  return (
    <group position={[-1.35, 0.075, 1.15]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.62, 36]} />
        <meshPhysicalMaterial
          ref={water}
          map={tex.water}
          color={pal.water}
          roughness={0.06}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          ior={1.33}
          specularIntensity={1.2}
          envMapIntensity={1.4}
          transparent
          opacity={0.94}
        />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => (rings.current[i] = m)} rotation={[-Math.PI / 2, 0, 0]} position={[0.08, 0.012, -0.05]}>
          <ringGeometry args={[0.3, 0.325, 40]} />
          <meshBasicMaterial color="#dff4ff" transparent opacity={0.3} depthWrite={false} />
        </mesh>
      ))}
      {/* lily pads */}
      {[[-0.28, 0.18, 0.13], [0.3, 0.24, 0.1], [0.12, -0.34, 0.085]].map(([x, z, s], i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, i * 1.3]} position={[x, 0.014, z]}>
          <circleGeometry args={[s, 18, 0.5, 5.4]} />
          <meshStandardMaterial color="#2e8b57" roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <mesh position={[-0.28, 0.05, 0.18]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshStandardMaterial color="#f9a8d4" emissive="#f9a8d4" emissiveIntensity={0.3} roughness={0.5} />
      </mesh>
    </group>
  )
}

/* ---------- Floating island ---------- */
function Island({ pal, scorpio }) {
  const tex = textures()
  const grassMat = useRef()
  useEffect(() => {
    if (!grassMat.current) return
    const entry = {
      mat: grassMat.current,
      base: new THREE.Color(scorpio ? '#c99aa6' : '#a5d6b0'),
      rough: 0.95,
    }
    weatherRegistry.grassMats.push(entry)
    return () => {
      weatherRegistry.grassMats = weatherRegistry.grassMats.filter((e) => e !== entry)
    }
  }, [scorpio])
  const rocks = useMemo(
    () => [
      [-3.4, -0.7, -1.4, 0.5], [3.6, -0.3, -1.8, 0.65], [-2.9, 0.9, -2.6, 0.35],
      [3.1, 1.3, -2.9, 0.4], [0.4, -2.1, -2.2, 0.45],
    ],
    []
  )
  const underside = useMemo(() => {
    const geo = new THREE.ConeGeometry(2.3, 2.9, 26, 7)
    const pos = geo.attributes.position
    const r = rng(99)
    const jitter = new Map()
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i)
      const key = `${pos.getX(i).toFixed(2)},${y.toFixed(2)},${pos.getZ(i).toFixed(2)}`
      if (!jitter.has(key)) jitter.set(key, (r() - 0.5) * 0.34 * (1 - Math.abs(y) / 1.6))
      const j = jitter.get(key)
      const x = pos.getX(i), z = pos.getZ(i)
      const d = Math.hypot(x, z) || 1
      pos.setX(i, x + (x / d) * j)
      pos.setZ(i, z + (z / d) * j)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <group position={[0, -0.55, 0]}>
      {/* grass top with procedural texture */}
      <mesh position={[0, -0.12, 0]} receiveShadow>
        <cylinderGeometry args={[2.65, 2.35, 0.34, 48]} />
        <meshStandardMaterial ref={grassMat} map={tex.grass} bumpMap={tex.grass} bumpScale={0.35} color={scorpio ? '#c99aa6' : '#a5d6b0'} roughness={0.95} />
      </mesh>
      {/* soil rim */}
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[2.38, 2.1, 0.22, 48]} />
        <meshStandardMaterial map={tex.rock} color="#8a6f57" roughness={1} />
      </mesh>
      {/* rock underside, vertex-displaced */}
      <mesh geometry={underside} position={[0, -1.9, 0]} rotation={[Math.PI, 0, 0.4]}>
        <meshStandardMaterial map={tex.rock} bumpMap={tex.rock} bumpScale={0.9} color={scorpio ? '#b08a98' : '#c9b49a'} roughness={1} flatShading />
      </mesh>
      <mesh position={[0.55, -2.95, 0.3]} rotation={[Math.PI, 0, -0.3]}>
        <coneGeometry args={[0.75, 1.7, 11]} />
        <meshStandardMaterial map={tex.rock} color="#a08a74" roughness={1} flatShading />
      </mesh>

      <GroundCover pal={pal} scorpio={scorpio} />
      <Pond pal={pal} />

      {/* torii gate with wood-ish red lacquer */}
      <group position={[0, 0.05, -1.55]}>
        {[-0.85, 0.85].map((x) => (
          <mesh key={x} position={[x, 0.95, 0]} castShadow>
            <cylinderGeometry args={[0.085, 0.11, 1.9, 14]} />
            <meshPhysicalMaterial map={tex.bark} color="#d64545" roughness={0.42} clearcoat={0.55} />
          </mesh>
        ))}
        <mesh position={[0, 2.0, 0]} castShadow>
          <boxGeometry args={[2.45, 0.15, 0.2]} />
          <meshPhysicalMaterial map={tex.bark} color="#d64545" roughness={0.42} clearcoat={0.55} />
        </mesh>
        <mesh position={[0, 2.1, 0]}>
          <boxGeometry args={[2.55, 0.06, 0.26]} />
          <meshStandardMaterial color="#7c2d2d" roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.62, 0]}>
          <boxGeometry args={[1.95, 0.11, 0.15]} />
          <meshPhysicalMaterial map={tex.bark} color="#b83838" roughness={0.45} clearcoat={0.5} />
        </mesh>
        <mesh position={[0, 1.8, 0]}>
          <boxGeometry args={[0.12, 0.32, 0.12]} />
          <meshStandardMaterial color="#a52f2f" roughness={0.5} />
        </mesh>
      </group>

      {/* trees */}
      <Tree position={[-1.6, 0.05, -0.55]} scale={1.25} pal={pal} seed={3} swayPhase={0} />
      <Tree position={[1.75, 0.05, -0.9]} scale={1.05} pal={pal} seed={7} swayPhase={1.4} />
      <Tree position={[-2.1, 0.05, 0.5]} scale={0.85} pal={pal} seed={11} swayPhase={2.6} />
      <Tree position={[2.2, 0.05, 0.3]} scale={0.72} pal={pal} seed={17} swayPhase={4} />
      <Tree position={[0.95, 0.05, -1.85]} scale={0.9} pal={pal} seed={23} swayPhase={5.2} />

      {/* stone lanterns (registered for Step 5 beat reactions) */}
      {[-1.15, 1.15].map((x, li) => (
        <group key={x} position={[x, 0.05, 1.4]} ref={(g) => { lampRegistry.groups[li] = g }}>
          <mesh position={[0, 0.05, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.17, 0.1, 10]} />
            <meshStandardMaterial map={tex.rock} color="#9aa3ad" roughness={1} />
          </mesh>
          <mesh position={[0, 0.32, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.055, 0.46, 10]} />
            <meshStandardMaterial map={tex.rock} color="#8b95a1" roughness={1} />
          </mesh>
          <mesh position={[0, 0.66, 0]}>
            <boxGeometry args={[0.24, 0.22, 0.24]} />
            <meshStandardMaterial ref={(m) => { lampRegistry.mats[li] = m }} color="#ffd9a0" emissive="#ffb45e" emissiveIntensity={2.4} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.83, 0]} castShadow>
            <coneGeometry args={[0.24, 0.14, 4]} />
            <meshStandardMaterial map={tex.rock} color="#7d8794" roughness={1} flatShading />
          </mesh>
          <pointLight ref={(l) => { lampRegistry.lights[li] = l }} position={[0, 0.68, 0]} intensity={2.6} distance={3.4} color="#ffb45e" />
        </group>
      ))}

      {/* stepping-stone path */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[(i - 1.5) * 0.14 + 0.35, 0.065, 0.95 + i * 0.4]} rotation={[0, i * 0.7, 0]} scale={[1, 0.32, 0.82]} receiveShadow castShadow>
          <dodecahedronGeometry args={[0.3 - i * 0.025, 1]} />
          <meshStandardMaterial map={tex.rock} color="#aeb6bf" roughness={1} flatShading />
        </mesh>
      ))}

      {/* boulders on the island */}
      {[[-2.25, -1.15, 0.3], [2.35, -1.5, 0.38], [1.95, 1.55, 0.24]].map(([x, z, s], i) => (
        <mesh key={i} position={[x, 0.12, z]} rotation={[i * 1.2, i * 2.1, 0.3]} castShadow receiveShadow>
          <dodecahedronGeometry args={[s, 1]} />
          <meshStandardMaterial map={tex.rock} bumpMap={tex.rock} bumpScale={0.5} color="#a89a89" roughness={1} flatShading />
        </mesh>
      ))}

      {/* floating rocks */}
      {rocks.map(([x, y, z, s], i) => (
        <Float key={i} speed={1.4} rotationIntensity={0.5} floatIntensity={0.9}>
          <mesh position={[x, y, z]} rotation={[i, i * 1.7, 0.4]}>
            <dodecahedronGeometry args={[s, 1]} />
            <meshStandardMaterial map={tex.rock} bumpMap={tex.rock} bumpScale={0.7} color="#b3a08d" roughness={1} flatShading />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

/* ---------- Volumetric-looking sprite clouds ---------- */
function Cloud({ position, scale, pal, seed, speed }) {
  const tex = textures()
  const group = useRef()
  const puffs = useMemo(() => {
    const r = rng(seed * 331 + 7)
    return Array.from({ length: 22 }, (_, i) => {
      const t = i / 21
      const x = (t - 0.5) * 2.6 + (r() - 0.5) * 0.7
      const arch = Math.sin(t * Math.PI) * 0.55
      const y = arch * (0.5 + r() * 0.7) + (r() - 0.5) * 0.34
      const z = (r() - 0.5) * 0.9
      const s = 0.5 + Math.sin(t * Math.PI) * 0.72 + r() * 0.4
      const shade = THREE.MathUtils.clamp(0.5 + y * 0.85 + (r() - 0.5) * 0.35, 0, 1)
      return { p: [x, y, z], s, shade, o: 0.15 + r() * 0.24, rot: r() * Math.PI }
    })
  }, [seed])
  const colors = useMemo(() => {
    const lit = new THREE.Color(pal.cloudLit)
    const mid = new THREE.Color(pal.cloudMid)
    const shade = new THREE.Color(pal.cloudShade)
    return puffs.map((p) =>
      p.shade > 0.5 ? mid.clone().lerp(lit, (p.shade - 0.5) * 2) : shade.clone().lerp(mid, p.shade * 2)
    )
  }, [pal, puffs])

  useEffect(() => {
    if (!group.current) return
    const entries = []
    group.current.children.forEach((sprite, i) => {
      const entry = { mat: sprite.material, base: colors[i].clone(), opacity: puffs[i].o }
      entries.push(entry)
      weatherRegistry.cloudSprites.push(entry)
    })
    return () => {
      weatherRegistry.cloudSprites = weatherRegistry.cloudSprites.filter((e) => !entries.includes(e))
    }
  }, [colors, puffs])

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    group.current.position.x = position[0] + Math.sin(t * speed + seed) * 0.85 + pointer.x * 0.35
    group.current.position.y = position[1] + Math.sin(t * speed * 1.7 + seed * 2) * 0.14 - pointer.y * 0.1
  })
  return (
    <group ref={group} position={position} scale={scale}>
      {puffs.map((p, i) => (
        <sprite key={i} position={p.p} scale={[p.s * 1.65, p.s * 1.02, 1]}>
          <spriteMaterial
            map={tex.cloudPuff}
            color={colors[i]}
            transparent
            opacity={p.o}
            depthWrite={false}
            rotation={p.rot}
          />
        </sprite>
      ))}
    </group>
  )
}
function Clouds({ pal }) {
  return (
    <group>
      <Cloud position={[-5.6, 3.8, -5.5]} scale={0.95} pal={pal} seed={2} speed={0.045} />
      <Cloud position={[5.8, 4.2, -6]} scale={1.05} pal={pal} seed={5} speed={0.038} />
      <Cloud position={[-6.4, 1.1, -3.6]} scale={0.75} pal={pal} seed={8} speed={0.055} />
      <Cloud position={[6.5, 1.4, -3.8]} scale={0.85} pal={pal} seed={11} speed={0.05} />
      <Cloud position={[0.4, 5.6, -8]} scale={1.25} pal={pal} seed={14} speed={0.03} />
      <Cloud position={[-3.4, 4.6, -6.4]} scale={0.9} pal={pal} seed={17} speed={0.042} />
    </group>
  )
}

/* ---------- Distant birds ---------- */
function Birds({ scorpio }) {
  const group = useRef()
  const birds = useMemo(() => {
    const r = rng(2024)
    return Array.from({ length: 7 }, (_, i) => ({
      off: i * 0.55, y: (r() - 0.5) * 0.7, z: (r() - 0.5) * 1.4, flap: 6 + r() * 3, s: 0.7 + r() * 0.6,
    }))
  }, [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    group.current.children.forEach((bird, i) => {
      const b = birds[i]
      const x = ((t * 0.55 + b.off * 2.4) % 26) - 13
      bird.position.set(x, 4.4 + b.y + Math.sin(t * 0.8 + i) * 0.22, -7.5 + b.z)
      const flap = Math.sin(t * b.flap + i * 1.7) * 0.65
      bird.children[0].rotation.z = flap
      bird.children[1].rotation.z = -flap
    })
  })
  const color = scorpio ? '#2a0a14' : '#16233f'
  return (
    <group ref={group}>
      {birds.map((b, i) => (
        <group key={i} scale={b.s}>
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.14, 0, 0]}>
              <boxGeometry args={[0.3, 0.018, 0.09]} />
              <meshBasicMaterial color={color} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

/* ---------- Orbiting project orbs (hoverable) ---------- */
const ORB_DEFS = [
  { color: '#38bdf8', r: 3.45, s: 0.2, ring: false, label: 'Social Media App' },
  { color: '#f472b6', r: 3.95, s: 0.17, ring: true, label: 'Music App' },
  { color: '#fbbf24', r: 3.25, s: 0.15, ring: false, label: 'Shopping App' },
  { color: '#a78bfa', r: 4.3, s: 0.18, ring: true, label: 'Solar System' },
]
function Orb({ def, angle, pal, hovered, setHovered, index }) {
  const mesh = useRef()
  const holder = useRef()
  const ring = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const target = hovered === index ? 1.55 : 1
    const s = THREE.MathUtils.lerp(mesh.current.scale.x, target, 0.14)
    mesh.current.scale.setScalar(s)
    mesh.current.material.emissiveIntensity = THREE.MathUtils.lerp(
      mesh.current.material.emissiveIntensity, hovered === index ? 1.5 : 0.5, 0.14)
    mesh.current.rotation.y = t * (hovered === index ? 2.4 : 0.7)
    if (holder.current) {
      const liftY = hovered === index ? 0.42 : 0
      holder.current.position.y += (liftY - holder.current.position.y) * 0.12
    }
    if (ring.current) ring.current.rotation.z = t * 0.9
  })
  return (
    <Float speed={2} floatIntensity={1.1} rotationIntensity={0.25}>
      <group position={[Math.cos(angle) * def.r, Math.sin(index * 2.1) * 0.55, Math.sin(angle) * def.r]}>
       <group ref={holder}>
        <mesh
          ref={mesh}
          onPointerOver={(e) => { e.stopPropagation(); setHovered(index); document.body.style.cursor = 'pointer' }}
          onPointerOut={() => { setHovered(-1); document.body.style.cursor = '' }}
        >
          <sphereGeometry args={[def.s, 32, 32]} />
          <meshPhysicalMaterial
            color={def.color}
            emissive={def.color}
            emissiveIntensity={0.5}
            roughness={0.12}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>
        {def.ring && (
          <mesh ref={ring} rotation={[Math.PI / 2.4, 0.4, 0]}>
            <torusGeometry args={[def.s * 1.65, 0.022, 8, 56]} />
            <meshStandardMaterial color={pal.accent} emissive={pal.accent} emissiveIntensity={0.8} roughness={0.3} />
          </mesh>
        )}
        {hovered === index && (
          <Html center position={[0, def.s + 0.34, 0]} style={{ pointerEvents: 'none' }} zIndexRange={[20, 0]}>
            <div className="orb-label">{def.label}</div>
          </Html>
        )}
       </group>
      </group>
    </Float>
  )
}
function Orbs({ pal }) {
  const group = useRef()
  const [hovered, setHovered] = useState(-1)
  useFrame(({ clock }) => {
    if (hovered === -1) group.current.rotation.y = clock.elapsedTime * 0.11
  })
  return (
    <group ref={group} position={[0, 0.7, 0]} rotation={[0.1, 0, -0.06]}>
      {ORB_DEFS.map((o, i) => (
        <Orb key={i} def={o} index={i} angle={(i / ORB_DEFS.length) * Math.PI * 2 + 0.6} pal={pal} hovered={hovered} setHovered={setHovered} />
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.95, 0.008, 6, 140]} />
        <meshBasicMaterial color={pal.accent} transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

/* ---------- Scorpio constellation ---------- */
const SCORPIO_PTS = [
  [-3.4, 3.9, -7], [-3.0, 3.55, -7], [-2.65, 3.15, -7], [-2.2, 2.8, -7],
  [-1.6, 2.55, -7], [-0.9, 2.45, -7], [-0.2, 2.6, -7], [0.45, 2.95, -7],
  [0.95, 3.45, -7], [1.2, 4.0, -7], [1.05, 4.55, -7], [0.7, 4.85, -7],
  [1.35, 4.95, -7],
]
function Constellation({ pal, scorpio }) {
  return (
    <group>
      <Line
        name="wx-constel"
        points={SCORPIO_PTS}
        color={scorpio ? '#fda4af' : '#93c5fd'}
        lineWidth={1.4}
        transparent
        opacity={0.4}
      />
      <group name="wx-constel-stars">
        {SCORPIO_PTS.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[i === 4 ? 0.085 : 0.055, 12, 12]} />
            <meshBasicMaterial color={i === 4 ? '#fbbf24' : '#e0f2fe'} transparent opacity={scorpio ? 1 : 0.65} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/* ---------- Sun / moon glow sprite ---------- */
function SunGlow({ scorpio }) {
  const tex = textures()
  const ref = useRef()
  useFrame(({ clock }) => {
    const s = 5.2 + Math.sin(clock.elapsedTime * 0.6) * 0.35
    ref.current.scale.set(s, s, 1)
  })
  return (
    <sprite ref={ref} name="wx-sun-glow" position={[7.5, 5.2, -11]}>
      <spriteMaterial
        map={tex.cloudPuff}
        color={scorpio ? '#ff7a59' : '#ffdf9e'}
        transparent
        opacity={scorpio ? 0.85 : 0.65}
        depthWrite={false}
      />
    </sprite>
  )
}

/* ---------- Gradient sky dome with sun glow (depth + realism) ---------- */
function SkyDome({ scorpio }) {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: env.skyTop.clone() },
      mid: { value: env.skyMid.clone() },
      horizon: { value: env.horizon.clone() },
      sunDir: { value: new THREE.Vector3(0.55, 0.38, -0.75).normalize() },
      sunCol: { value: env.sunCol.clone() },
      flash: { value: 0 },
    },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `
      varying vec3 vDir; uniform vec3 top; uniform vec3 mid; uniform vec3 horizon;
      uniform vec3 sunDir; uniform vec3 sunCol; uniform float flash;
      void main(){
        float h = clamp(vDir.y, -1.0, 1.0);
        vec3 col = h > 0.18 ? mix(mid, top, smoothstep(0.18, 0.85, h))
                            : mix(horizon, mid, smoothstep(-0.12, 0.18, h));
        float s = max(dot(normalize(vDir), sunDir), 0.0);
        col += sunCol * (pow(s, 90.0) * 0.85 + pow(s, 7.0) * 0.28);
        col += vec3(0.75, 0.85, 1.0) * flash * 0.55;
        gl_FragColor = vec4(col, 1.0);
      }`,
  }), [])
  return (
    <mesh name="wx-sky" material={mat} renderOrder={-10}>
      <sphereGeometry args={[46, 32, 20]} />
    </mesh>
  )
}

/* distant mountain silhouettes + far floating islets for depth */
function FarRanges({ pal, scorpio }) {
  const tex = textures()
  const peaks = useMemo(() => {
    const r = rng(2024)
    return Array.from({ length: 11 }, (_, i) => {
      const a = (i / 11) * Math.PI * 2 + r() * 0.35
      const d = 26 + r() * 8
      return { p: [Math.cos(a) * d, -9 + r() * 1.6, Math.sin(a) * d - 8], s: 5 + r() * 5, h: 6.5 + r() * 6, rot: r() * 3 }
    })
  }, [])
  const islets = useMemo(() => [
    [-11.5, 2.2, -12, 0.7], [12.5, 3, -13, 0.85], [-14, -0.4, -9, 0.5], [14.5, 0.8, -10, 0.6], [0, 5.4, -17, 1],
  ], [])
  return (
    <group>
      {peaks.map((pk, i) => (
        <mesh key={i} position={pk.p} rotation={[0, pk.rot, 0]}>
          <coneGeometry args={[pk.s, pk.h, 7, 3]} />
          <meshStandardMaterial map={tex.rock} color={scorpio ? '#8a5a6a' : '#7e9cbd'} roughness={1} flatShading transparent opacity={0.62} />
        </mesh>
      ))}
      {islets.map(([x, y, z, s], i) => (
        <Float key={i} speed={1.1} floatIntensity={0.7} rotationIntensity={0.2}>
          <group position={[x, y, z]} scale={s}>
            <mesh position={[0, 0.32, 0]}>
              <cylinderGeometry args={[1.05, 0.85, 0.3, 22]} />
              <meshStandardMaterial map={tex.grass} color={scorpio ? '#b98a97' : '#8fc49c'} roughness={0.95} />
            </mesh>
            <mesh position={[0, -0.65, 0]} rotation={[Math.PI, 0, i]}>
              <coneGeometry args={[0.85, 1.6, 9]} />
              <meshStandardMaterial map={tex.rock} color="#a08a74" roughness={1} flatShading />
            </mesh>
            <Tree position={[0.25, 0.45, -0.15]} scale={0.62} pal={pal} seed={31 + i * 4} swayPhase={i * 1.7} />
          </group>
        </Float>
      ))}
    </group>
  )
}

/* soft god-ray shafts from the sun */
function GodRays({ scorpio }) {
  const group = useRef()
  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.z = Math.sin(clock.elapsedTime * 0.07) * 0.03
  })
  return (
    <group ref={group} name="wx-god-rays" position={[4.6, 3.4, -5.5]} rotation={[0.22, 0, 0.62]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[(i - 1) * 1.7, 0, -i * 0.8]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.85 + i * 0.35, 11, 20, 1, true]} />
          <meshBasicMaterial
            color={scorpio ? '#ff9a66' : '#ffe3ae'}
            transparent opacity={0.02 - i * 0.005}
            blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} fog={false}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- Step 5: beat-reactive island ---------- */
const lampRegistry = { mats: [], lights: [], groups: [] }
const PINK = new THREE.Color('#fb7185')
const CYAN = new THREE.Color('#5eead4')
const WARM = new THREE.Color('#ffb45e')
const tmpColor = new THREE.Color()
const tmpMat4 = new THREE.Matrix4()
const tmpQuat = new THREE.Quaternion()
const tmpPos = new THREE.Vector3()
const tmpScale = new THREE.Vector3()
const EQ_COUNT = 28

function BeatFX() {
  const eq = useRef()
  const ripples = useRef([])
  const heights = useRef(new Array(EQ_COUNT).fill(0))
  const pulse = useRef(0)
  const rippleState = useRef(Array.from({ length: 10 }, () => ({ t: 99 })))
  const rippleIdx = useRef(0)

  useEffect(() => audio.onBeat((strength) => {
    pulse.current = Math.min(1.2, strength)
    const r = rippleState.current[rippleIdx.current % rippleState.current.length]
    rippleIdx.current += 1
    r.t = 0
  }), [])

  useEffect(() => {
    if (!eq.current) return
    for (let i = 0; i < EQ_COUNT; i++) {
      tmpColor.copy(PINK).lerp(CYAN, i / (EQ_COUNT - 1))
      eq.current.setColorAt(i, tmpColor)
    }
    if (eq.current.instanceColor) eq.current.instanceColor.needsUpdate = true
  }, [])

  useFrame((_, delta) => {
    const on = appStore.get().musicOn
    const { bass, mid } = audio.bands
    pulse.current = Math.max(0, pulse.current - delta * 3.2)

    /* lamps: emissive = base + bass*2.5, hue pink<->cyan with mid */
    lampRegistry.mats.forEach((m, i) => {
      if (!m) return
      m.emissiveIntensity = (on ? 1.1 + bass * 2.5 + pulse.current * 0.8 : 2.4) * env.lamp
      tmpColor.copy(WARM)
      if (on) tmpColor.lerp(PINK.clone().lerp(CYAN, Math.min(1, mid * 1.6)), 0.75)
      m.emissive.copy(tmpColor)
      const l = lampRegistry.lights[i]
      if (l) { l.intensity = (on ? 1.4 + bass * 4.5 : 2.6) * env.lamp; l.color.copy(tmpColor) }
      const g = lampRegistry.groups[i]
      if (g) { const s = 1 + pulse.current * 0.1; g.scale.set(s, s, s) } // prop pulse 1->1.1
    })

    /* EQ ring: instanced bars, heights from FFT bins (lerp .25) */
    if (eq.current) {
      eq.current.visible = on
      if (on) {
        const bins = audio.freqBins(EQ_COUNT)
        for (let i = 0; i < EQ_COUNT; i++) {
          heights.current[i] += (bins[i] - heights.current[i]) * 0.25
          const h = 0.12 + heights.current[i] * 1.5
          const a = (i / EQ_COUNT) * Math.PI * 2
          tmpPos.set(Math.cos(a) * 3.35, -0.55 + h / 2, Math.sin(a) * 3.35)
          tmpQuat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a)
          tmpScale.set(1, h, 1)
          tmpMat4.compose(tmpPos, tmpQuat, tmpScale)
          eq.current.setMatrixAt(i, tmpMat4)
        }
        eq.current.instanceMatrix.needsUpdate = true
      }
    }

    /* ground ripple rings on beat */
    rippleState.current.forEach((r, i) => {
      const mesh = ripples.current[i]
      if (!mesh) return
      r.t += delta
      const f = r.t / 1.0
      if (!on || f >= 1) { mesh.visible = false; return }
      mesh.visible = true
      const s = 0.6 + f * 5.4
      mesh.scale.set(s, s, 1)
      mesh.material.opacity = 0.55 * (1 - f)
    })
  })

  return (
    <group>
      <instancedMesh ref={eq} args={[undefined, undefined, EQ_COUNT]} frustumCulled={false}>
        <boxGeometry args={[0.14, 1, 0.14]} />
        <meshBasicMaterial toneMapped={false} transparent opacity={0.92} />
      </instancedMesh>
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh
          key={i}
          ref={(m) => { ripples.current[i] = m }}
          position={[0, -0.44, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          visible={false}
        >
          <ringGeometry args={[0.92, 1, 48]} />
          <meshBasicMaterial color="#5eead4" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- Camera rig: scroll + parallax ---------- */
const CAM_KEYS = [
  { p: [0, 1.5, 8.6], l: [0, 0.9, 0] },
  { p: [4.6, 2.3, 6.4], l: [0, 0.7, 0] },
  { p: [-4.8, 2.7, 6.2], l: [0, 0.8, 0] },
  { p: [0, 3.6, 7.4], l: [0, 0.4, 0] },
  { p: [0, 1.3, 10.2], l: [0, 1.0, 0] },
]
function CameraRig({ scrollRef, mouseRef }) {
  const { camera, size } = useThree()
  const look = useRef(new THREE.Vector3(0, 0.9, 0))
  const tmpP = useMemo(() => new THREE.Vector3(), [])
  const tmpL = useMemo(() => new THREE.Vector3(), [])
  const nextP = useMemo(() => new THREE.Vector3(), [])
  const nextL = useMemo(() => new THREE.Vector3(), [])
  const fovPunch = useRef(0)
  useEffect(() => audio.onBeat((s) => { fovPunch.current = Math.min(1, s) }), [])
  useFrame((_, delta) => {
    if (appStore.get().mode === 'drive') return // Drive.jsx owns the camera
    /* Step 5: FOV punch +1.2deg on beat, damped back */
    fovPunch.current = Math.max(0, fovPunch.current - delta * 3.4)
    const targetFov = 46 + fovPunch.current * 1.2
    if (Math.abs(camera.fov - targetFov) > 0.01) {
      camera.fov += (targetFov - camera.fov) * 0.35
      camera.updateProjectionMatrix()
    }
    const prog = THREE.MathUtils.clamp(scrollRef.current, 0, 1) * (CAM_KEYS.length - 1)
    const i = Math.min(Math.floor(prog), CAM_KEYS.length - 2)
    const f = prog - i
    const ease = f * f * (3 - 2 * f)
    tmpP.set(...CAM_KEYS[i].p).lerp(nextP.set(...CAM_KEYS[i + 1].p), ease)
    tmpL.set(...CAM_KEYS[i].l).lerp(nextL.set(...CAM_KEYS[i + 1].l), ease)
    const aspect = size.width / size.height
    const dist = aspect < 0.75 ? 1.72 : aspect < 1.15 ? 1.3 : 1
    tmpP.multiplyScalar(dist)
    tmpP.x += mouseRef.current.x * 0.55
    tmpP.y += mouseRef.current.y * 0.35
    camera.position.lerp(tmpP, 0.045)
    if (env.shake > 0.0005) {
      camera.position.x += (Math.random() - 0.5) * env.shake * 2
      camera.position.y += (Math.random() - 0.5) * env.shake * 2
    }
    if (avatar.jumpNudge) camera.position.y -= avatar.jumpNudge
    look.current.lerp(tmpL, 0.05)
    camera.lookAt(look.current)
  })
  return null
}

export default function Scene({ scorpio, scrollRef, mouseRef, dragRef }) {
  const pal = scorpio ? PALETTES.scorpio : PALETTES.ghibli
  const world = useRef()
  const { size } = useThree()

  const driving = useAppState((s) => s.mode) === 'drive'
  useFrame(({ clock }) => {
    if (appStore.get().mode === 'drive') {
      /* Step 8: freeze world to neutral so car physics = world coords */
      dragRef.current.current += (0 - dragRef.current.current) * 0.08
      dragRef.current.target = dragRef.current.current
      world.current.rotation.y = dragRef.current.current
      world.current.position.x += (0 - world.current.position.x) * 0.08
      world.current.position.y += (0 - world.current.position.y) * 0.08
      return
    }
    const idle = scrollRef.current < 0.04 && !dragRef.current.dragging
    if (idle) dragRef.current.target += 0.0016
    dragRef.current.current += (dragRef.current.target - dragRef.current.current) * 0.06
    world.current.rotation.y = dragRef.current.current
    const heroAmt = Math.max(0, 1 - scrollRef.current * 4)
    const desktop = size.width > 900
    const tx = desktop ? 1.65 * heroAmt : 0
    const ty = (desktop ? 0.3 : 2.0) * heroAmt + Math.sin(clock.elapsedTime * 0.7) * 0.09
    world.current.position.x += (tx - world.current.position.x) * 0.05
    world.current.position.y += (ty - world.current.position.y) * 0.05
  })

  return (
    <>
      <fog attach="fog" args={[pal.fog, 10, 32]} />
      <hemisphereLight name="wx-hemi" args={[pal.hemiSky, pal.hemiGround, 1.05]} />
      <directionalLight
        name="wx-sun"
        position={[6, 8, 4]}
        intensity={2.65}
        color={pal.sun}
        castShadow
        shadow-mapSize={size.width > 900 ? [2048, 2048] : [1024, 1024]}
        shadow-radius={5}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-camera-far={22}
        shadow-bias={-0.0004}
      />
      <directionalLight name="wx-accent" position={[-6, 3, -4]} intensity={0.55} color={pal.accent} />
      <pointLight name="wx-point" position={[0, 2.4, 3.4]} intensity={7} distance={9} color={pal.accent} />

      <Stars radius={42} depth={26} count={2600} factor={4.2} saturation={0.5} fade speed={0.7} />
      {/* fireflies / drifting pollen */}
      <Sparkles name="wx-sparkles" count={150} scale={[13, 7, 9]} position={[0, 1.6, -1]} size={3.4} speed={0.35} color={pal.sparkle} opacity={0.8} />
      <Sparkles name="wx-sparkles-2" count={70} scale={[9, 4, 7]} position={[0, 0.6, 0.5]} size={5.5} speed={0.22} color={pal.accent} opacity={0.55} />

      <SkyDome scorpio={scorpio} />
      <FarRanges pal={pal} scorpio={scorpio} />
      <GodRays scorpio={scorpio} />
      <SunGlow scorpio={scorpio} />
      <Constellation pal={pal} scorpio={scorpio} />
      <Clouds pal={pal} />
      <Birds scorpio={scorpio} />

      <group ref={world}>
        <Island pal={pal} scorpio={scorpio} />
        <BeatFX />
        <WeatherFX scorpio={scorpio} />
        <group position={[0, -0.5, 0]}>
          <Avatar scorpio={scorpio} scrollRef={scrollRef} />
        </group>
        <Orbs pal={pal} />
        {driving && (
          <Suspense fallback={null}>
            <Drive />
          </Suspense>
        )}
      </group>

      <CameraRig scrollRef={scrollRef} mouseRef={mouseRef} />
    </>
  )
}
