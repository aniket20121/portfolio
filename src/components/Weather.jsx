/* Step 6: weather particle systems + environment application.
   One Points/InstancedMesh per system, counts scaled by quality,
   pooled (visible=false at amount 0), disposed on unmount. */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { env, tweenWeather, weatherRegistry } from '../core/weather.js'
import { appStore } from '../core/state.js'
import { quality } from '../core/quality.js'
import { audio } from '../core/audio.js'
import { reducedMotion } from '../core/avatar.js'

function rng(seed) {
  let s = seed
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
}
function softCircleTex() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.55, 'rgba(255,255,255,.55)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

const tmpM = new THREE.Matrix4()
const tmpQ = new THREE.Quaternion()
const tmpP = new THREE.Vector3()
const tmpS = new THREE.Vector3()
const tmpC = new THREE.Color()
const GREY = new THREE.Color('#5b6b82')
const WHITE = new THREE.Color('#eaf6ff')

/* ---------------- Rain: instanced streaks + ground ripples ---------------- */
function Rain() {
  const mesh = useRef()
  const ripples = useRef([])
  const { count, drops, rippleData } = useMemo(() => {
    const q = quality.get()
    const base = q.mobile ? 1000 : 2500
    const count = Math.round(base * q.particleMultiplier)
    const r = rng(60606)
    const drops = Array.from({ length: count }, () => ({
      x: (r() - 0.5) * 17, y: r() * 11 - 2, z: (r() - 0.5) * 12 - 1,
      v: 11 + r() * 4, // ~28u/s spec, scaled to this scene
    }))
    const rippleData = Array.from({ length: 40 }, () => {
      const a = r() * Math.PI * 2
      const rad = Math.sqrt(r()) * 2.35
      return { x: Math.cos(a) * rad, z: Math.sin(a) * rad, phase: r(), speed: 0.7 + r() * 0.7 }
    })
    weatherRegistry.counts.rain = count
    return { count, drops, rippleData }
  }, [])
  const tilt = useMemo(
    () => new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, THREE.MathUtils.degToRad(5))),
    []
  )

  useEffect(() => () => {
    mesh.current?.geometry.dispose()
    mesh.current?.material.dispose()
    ripples.current.forEach((m) => { m?.geometry.dispose(); m?.material.dispose() })
  }, [])

  useFrame((_, delta) => {
    const amt = env.rainAmt
    const on = amt > 0.01
    weatherRegistry.counts.rainActive = on ? count : 0
    if (mesh.current) {
      mesh.current.visible = on
      mesh.current.material.opacity = amt * 0.78
      if (on) {
        const wind = Math.tan(THREE.MathUtils.degToRad(5))
        for (let i = 0; i < count; i++) {
          const d = drops[i]
          d.y -= d.v * delta
          d.x -= d.v * wind * delta
          if (d.y < -0.6) { d.y = 9 + Math.random() * 1.5; d.x = (Math.random() - 0.5) * 17 }
          tmpP.set(d.x, d.y, d.z)
          tmpS.set(1, 0.8 + d.v / 22, 1)
          tmpM.compose(tmpP, tilt, tmpS)
          mesh.current.setMatrixAt(i, tmpM)
        }
        mesh.current.instanceMatrix.needsUpdate = true
      }
    }
    rippleData.forEach((r, i) => {
      const m = ripples.current[i]
      if (!m) return
      m.visible = on
      if (!on) return
      const f = (performance.now() / 1000 * r.speed + r.phase) % 1
      const s = 0.25 + f * 1.5
      m.scale.set(s, s, 1)
      m.material.opacity = amt * 0.5 * (1 - f)
    })
  })

  return (
    <group>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false} visible={false}>
        <boxGeometry args={[0.013, 0.46, 0.013]} />
        <meshBasicMaterial color="#bcd9f5" transparent opacity={0} depthWrite={false} />
      </instancedMesh>
      {rippleData.map((r, i) => (
        <mesh
          key={i}
          ref={(m) => { ripples.current[i] = m }}
          position={[r.x, -0.47, r.z]}
          rotation={[-Math.PI / 2, 0, 0]}
          visible={false}
        >
          <ringGeometry args={[0.09, 0.105, 24]} />
          <meshBasicMaterial color="#dff4ff" transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

/* ---------------- Snow: soft sprite points, per-point size ---------------- */
function Snow() {
  const points = useRef()
  const { count, flakes, geo, mat } = useMemo(() => {
    const q = quality.get()
    const base = q.mobile ? 900 : 2200
    const count = Math.round(base * q.particleMultiplier)
    const r = rng(70707)
    const flakes = Array.from({ length: count }, () => ({
      x: (r() - 0.5) * 17, y: r() * 11 - 2, z: (r() - 0.5) * 12 - 1,
      v: 0.55 + r() * 0.75, sway: 0.4 + r() * 0.9, phase: r() * Math.PI * 2,
      size: 14 + r() * 30, // shader px scale ~0.04-0.12 world at hero distance
    }))
    const pos = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    flakes.forEach((f, i) => { pos.set([f.x, f.y, f.z], i * 3); sizes[i] = f.size })
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uTex: { value: softCircleTex() }, uOpacity: { value: 0 } },
      vertexShader: `
        attribute float aSize; varying float vA;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize / max(1.0, -mv.z);
          vA = smoothstep(16.0, 7.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D uTex; uniform float uOpacity; varying float vA;
        void main(){
          vec4 t = texture2D(uTex, gl_PointCoord);
          gl_FragColor = vec4(vec3(0.96, 0.98, 1.0), t.a * uOpacity * vA);
        }`,
    })
    weatherRegistry.counts.snow = count
    return { count, flakes, geo, mat }
  }, [])

  useEffect(() => () => { geo.dispose(); mat.uniforms.uTex.value.dispose(); mat.dispose() }, [geo, mat])

  useFrame(({ clock }, delta) => {
    const amt = env.snowAmt
    const on = amt > 0.01
    weatherRegistry.counts.snowActive = on ? count : 0
    if (!points.current) return
    points.current.visible = on
    mat.uniforms.uOpacity.value = amt * 0.95
    if (!on) return
    const t = clock.elapsedTime
    const pos = geo.attributes.position
    for (let i = 0; i < count; i++) {
      const f = flakes[i]
      f.y -= f.v * delta
      if (f.y < -0.6) { f.y = 9 + Math.random(); f.x = (Math.random() - 0.5) * 17 }
      pos.setXYZ(
        i,
        f.x + Math.sin(t * f.sway + f.phase) * 0.35,
        f.y,
        f.z + Math.cos(t * f.sway * 0.8 + f.phase) * 0.25
      )
    }
    pos.needsUpdate = true
  })

  return <points ref={points} geometry={geo} material={mat} frustumCulled={false} visible={false} />
}

/* ---------------- Night: twinkling stars, moon, fireflies ---------------- */
function NightSky() {
  const stars = useRef()
  const moon = useRef()
  const moonGlow = useRef()
  const flies = useRef()
  const { starGeo, starMat, flyGeo, flyMat, flyData, tex } = useMemo(() => {
    const q = quality.get()
    const starCount = Math.round(1500 * Math.max(0.45, q.particleMultiplier))
    const r = rng(80808)
    const pos = new Float32Array(starCount * 3)
    const phase = new Float32Array(starCount)
    const sizes = new Float32Array(starCount)
    for (let i = 0; i < starCount; i++) {
      const a = r() * Math.PI * 2
      const y = 0.08 + r() * 0.92
      const rad = Math.sqrt(1 - y * y) * 40
      pos.set([Math.cos(a) * rad, y * 40, Math.sin(a) * rad - 6], i * 3)
      phase[i] = r() * Math.PI * 2
      sizes[i] = 22 + r() * 42
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1))
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    const tex = softCircleTex()
    const starMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { uTex: { value: tex }, uOpacity: { value: 0 }, uTime: { value: 0 } },
      vertexShader: `
        attribute float aPhase; attribute float aSize;
        uniform float uTime; varying float vTw;
        void main(){
          vTw = 0.62 + 0.38 * sin(uTime * (1.4 + fract(aPhase) * 2.2) + aPhase);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize / max(6.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D uTex; uniform float uOpacity; varying float vTw;
        void main(){
          vec4 t = texture2D(uTex, gl_PointCoord);
          gl_FragColor = vec4(vec3(0.88, 0.94, 1.0), t.a * uOpacity * vTw);
        }`,
    })
    const flyCount = 60
    const flyData = Array.from({ length: flyCount }, () => ({
      x: (r() - 0.5) * 9, y: r() * 3.2 - 0.2, z: (r() - 0.5) * 7,
      phase: r() * Math.PI * 2, speed: 0.25 + r() * 0.5,
    }))
    const flyPos = new Float32Array(flyCount * 3)
    const flyGeo = new THREE.BufferGeometry()
    flyGeo.setAttribute('position', new THREE.BufferAttribute(flyPos, 3))
    const flyMat = new THREE.PointsMaterial({
      map: tex, color: '#ffe9b0', size: 0.11, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    })
    weatherRegistry.counts.stars = starCount
    weatherRegistry.counts.fireflies = flyCount
    return { starGeo, starMat, flyGeo, flyMat, flyData, tex }
  }, [])

  useEffect(() => () => {
    starGeo.dispose(); starMat.dispose(); flyGeo.dispose(); flyMat.dispose(); tex.dispose()
  }, [starGeo, starMat, flyGeo, flyMat, tex])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    starMat.uniforms.uTime.value = t
    starMat.uniforms.uOpacity.value = env.stars
    if (stars.current) stars.current.visible = env.stars > 0.02
    const m = env.moon
    if (moon.current) {
      moon.current.visible = m > 0.02
      moon.current.material.opacity = m
    }
    if (moonGlow.current) {
      moonGlow.current.visible = m > 0.02
      moonGlow.current.material.opacity = m * 0.55
      const s = 4.6 + Math.sin(t * 0.5) * 0.2
      moonGlow.current.scale.set(s, s, 1)
    }
    const fAmt = env.fireflies
    flyMat.opacity = fAmt * (0.65 + Math.sin(t * 2.3) * 0.25)
    if (flies.current) {
      flies.current.visible = fAmt > 0.02
      if (flies.current.visible) {
        const pos = flyGeo.attributes.position
        flyData.forEach((f, i) => {
          pos.setXYZ(
            i,
            f.x + Math.sin(t * f.speed + f.phase) * 0.7,
            f.y + Math.sin(t * f.speed * 1.6 + f.phase * 2) * 0.35,
            f.z + Math.cos(t * f.speed * 0.8 + f.phase) * 0.6
          )
        })
        pos.needsUpdate = true
      }
    }
    weatherRegistry.counts.starsActive = env.stars > 0.02 ? weatherRegistry.counts.stars : 0
    weatherRegistry.counts.firefliesActive = fAmt > 0.02 ? 60 : 0
  })

  return (
    <group>
      <points ref={stars} geometry={starGeo} material={starMat} frustumCulled={false} visible={false} />
      <mesh ref={moon} position={[-9.5, 7.2, -15]} visible={false}>
        <circleGeometry args={[0.85, 40]} />
        <meshBasicMaterial color="#e8f1ff" transparent opacity={0} fog={false} />
      </mesh>
      <sprite ref={moonGlow} position={[-9.5, 7.2, -15.4]} visible={false}>
        <spriteMaterial map={tex} color="#bcd6ff" transparent opacity={0} depthWrite={false} fog={false} />
      </sprite>
      <points ref={flies} geometry={flyGeo} material={flyMat} frustumCulled={false} visible={false} />
    </group>
  )
}

/* ---------------- Sunset pink rim + extra god-ray cone ---------------- */
function SunsetFX() {
  const rim = useRef()
  const cone = useRef()
  useFrame(({ clock }) => {
    if (rim.current) rim.current.intensity = env.rim
    if (cone.current) {
      cone.current.visible = env.rim > 0.05
      cone.current.material.opacity = env.rim * 0.028 * (0.85 + Math.sin(clock.elapsedTime * 0.4) * 0.15)
    }
  })
  return (
    <group>
      <directionalLight ref={rim} position={[-5, 2.2, -6]} intensity={0} color="#fb7185" />
      <mesh ref={cone} position={[4.4, 2.2, -4.6]} rotation={[0.5, 0, 1.05]} visible={false}>
        <coneGeometry args={[2.4, 13, 24, 1, true]} />
        <meshBasicMaterial
          color="#ff9a66" transparent opacity={0} blending={THREE.AdditiveBlending}
          depthWrite={false} side={THREE.DoubleSide} fog={false}
        />
      </mesh>
    </group>
  )
}

/* ---------------- Lightning (rain only) ---------------- */
function useLightning() {
  useEffect(() => {
    let timer = null
    let thunderTimer = null
    let alive = true
    const schedule = () => {
      if (!alive) return
      timer = setTimeout(strike, 5000 + Math.random() * 6000)
    }
    const strike = () => {
      if (!alive) return
      if (appStore.get().weather === 'rain' && !document.hidden) {
        env.lightningCount += 1
        const tl = gsap.timeline()
        if (reducedMotion()) {
          tl.to(env, { flash: 0.35, duration: 0.12 })
            .to(env, { flash: 0, duration: 0.5 })
        } else {
          env.shake = 0.015
          tl.to(env, { flash: 1, duration: 0.05 })
            .to(env, { flash: 0.16, duration: 0.07 })
            .to(env, { flash: 0.72, duration: 0.06 })
            .to(env, { flash: 0, duration: 0.32 })
          thunderTimer = setTimeout(() => audio.thunder?.(), 350 + Math.random() * 600)
        }
      }
      schedule()
    }
    schedule()
    return () => { alive = false; clearTimeout(timer); clearTimeout(thunderTimer) }
  }, [])
}

/* ---------------- Environment application (every frame) ---------------- */
export default function WeatherFX({ scorpio }) {
  const { scene, gl } = useThree()
  const nodes = useRef(null)
  const first = useRef(true)
  useLightning()

  /* weather/scorpio changes blend through the env tween */
  useEffect(() => {
    const name = appStore.get().weather
    if (first.current) {
      first.current = false
      tweenWeather(name, scorpio, { duration: 0 })
    } else {
      tweenWeather(name, scorpio)
    }
  }, [scorpio])
  useEffect(
    () => appStore.subscribe((s) => {
      if (s.weather !== WeatherFX._last) {
        WeatherFX._last = s.weather
        tweenWeather(s.weather, scorpio)
      }
    }),
    [scorpio]
  )

  useFrame((_, delta) => {
    if (!nodes.current) {
      const get = (n) => scene.getObjectByName(n)
      nodes.current = {
        hemi: get('wx-hemi'), sun: get('wx-sun'), accent: get('wx-accent'),
        point: get('wx-point'), sky: get('wx-sky'), sunGlow: get('wx-sun-glow'),
        godRays: get('wx-god-rays'), sparkles: get('wx-sparkles'),
        sparkles2: get('wx-sparkles-2'), constel: get('wx-constel'),
        constelStars: get('wx-constel-stars'),
      }
    }
    const n = nodes.current
    env.shake = Math.max(0, env.shake - delta * 0.06)

    if (scene.fog) {
      scene.fog.color.copy(env.fog)
      scene.fog.near = env.fogNear
      scene.fog.far = env.fogFar
    }
    if (n.hemi) {
      n.hemi.color.copy(env.hemiSky)
      n.hemi.groundColor.copy(env.hemiGround)
      n.hemi.intensity = env.hemi + env.flash * 2.5
    }
    if (n.sun) {
      n.sun.position.set(env.sunX, env.sunY, env.sunZ)
      n.sun.color.copy(env.sun)
      n.sun.intensity = env.sunI + env.flash * 1.6
    }
    if (n.accent) { n.accent.color.copy(env.accent); n.accent.intensity = env.accentI }
    if (n.point) n.point.color.copy(env.accent)
    if (n.sky?.material?.uniforms) {
      const u = n.sky.material.uniforms
      u.top.value.copy(env.skyTop)
      u.mid.value.copy(env.skyMid)
      u.horizon.value.copy(env.horizon)
      u.sunCol.value.copy(env.sunCol)
      u.sunDir.value.set(env.sunX, env.sunY, env.sunZ).normalize()
      if (u.flash) u.flash.value = env.flash
    }
    if (n.sunGlow) {
      const len = Math.hypot(env.sunX, env.sunY, env.sunZ) || 1
      n.sunGlow.position.set(env.sunX / len * 15, env.sunY / len * 15, env.sunZ / len * 15 - 3)
      n.sunGlow.material.color.copy(env.sunGlowColor)
      n.sunGlow.material.opacity = env.sunGlow + env.flash * 0.4
    }
    if (n.godRays) {
      n.godRays.traverse((o) => {
        if (o.material) {
          if (o.material.userData.base == null) o.material.userData.base = o.material.opacity
          o.material.opacity = o.material.userData.base * env.godRay
          o.material.color.copy(env.sunCol)
        }
      })
    }
    for (const sp of [n.sparkles, n.sparkles2]) {
      if (sp?.material) {
        if (sp.material.userData.base == null) sp.material.userData.base = sp.material.opacity
        sp.material.opacity = sp.material.userData.base * env.particle
      }
    }
    if (n.constel?.material) {
      const pulse = scorpio ? 0.88 + Math.sin(performance.now() / 1000 * 2.4) * 0.12 : 1
      n.constel.material.opacity = env.constel * pulse
      n.constel.material.color.copy(env.constelColor)
    }
    if (n.constelStars) {
      n.constelStars.children.forEach((m, i) => {
        if (!m.material) return
        m.material.opacity = Math.min(1, 0.25 + env.constel * 0.85)
        if (i !== 4) m.material.color.copy(env.constelColor).lerp(WHITE, 0.55)
      })
    }
    /* registered island grass: snow whitening + wet roughness */
    for (const g of weatherRegistry.grassMats) {
      if (!g.mat) continue
      g.mat.color.copy(g.base).lerp(WHITE, env.snow * 0.92)
      if (g.mat.emissive) { g.mat.emissive.copy(WHITE); g.mat.emissiveIntensity = env.snow * 0.22 }
      g.mat.roughness = THREE.MathUtils.lerp(g.rough, 0.35, env.wet)
    }
    /* cloud sprites: darker + denser in rain/night */
    for (const c of weatherRegistry.cloudSprites) {
      if (!c.mat) continue
      c.mat.opacity = Math.min(0.85, c.opacity * env.cloud)
      c.mat.color.copy(c.base).lerp(GREY, env.cloudDark * 0.75)
    }
    gl.toneMappingExposure = env.exposure + env.flash * 0.25
    const t = tmpC.copy(env.tint).convertLinearToSRGB()
    document.documentElement.style.setProperty(
      '--tint',
      `rgba(${Math.round(t.r * 255)},${Math.round(t.g * 255)},${Math.round(t.b * 255)},${env.tintA.toFixed(3)})`
    )
  })

  return (
    <group>
      <Rain />
      <Snow />
      <NightSky />
      <SunsetFX />
    </group>
  )
}
WeatherFX._last = null
