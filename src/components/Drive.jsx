/* Step 8: drive a cute low-poly car on the island.
   Lazy-loaded (with cannon-es) only when Drive is first opened.
   Island: top radius 2.65, grass surface y=-0.5 (world group local).
   Car physics: arcade bicycle-ish model, fixed 1/60 accumulator.
   Props: cannon-es bodies knocked by a kinematic car sphere. */
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import * as CANNON from 'cannon-es'
import { useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { appStore } from '../core/state.js'
import { driveState } from '../core/drive.js'
import { audio } from '../core/audio.js'
import { env } from '../core/weather.js'
import { reducedMotion } from '../core/avatar.js'

const GROUND_Y = -0.5
const BOUND_R = 2.18          // car centre never leaves the grass
const MAX_SPEED = 3.3         // spec 9 u/s scaled to this island
const MAX_REVERSE = 1.5
const ACCEL = 5.2             // spec 14 scaled
const STEP = 1 / 60

/* static circle colliders [x, z, r]: trees, lanterns, avatar, torii posts, boulders, pond */
const COLLIDERS = [
  [-1.6, -0.55, 0.3], [1.75, -0.9, 0.28], [-2.1, 0.5, 0.24], [2.2, 0.3, 0.22], [0.95, -1.85, 0.26],
  [-1.15, 1.4, 0.2], [1.15, 1.4, 0.2],
  [0, 0.35, 0.42],                       // avatar
  [-0.85, -1.55, 0.18], [0.85, -1.55, 0.18], // torii posts
  [-2.25, -1.15, 0.34], [2.35, -1.5, 0.42], [1.95, 1.55, 0.28],
]

/* deterministic prop layout: ring + slalom line, clear of avatar/torii */
function propLayout() {
  const out = []
  const kinds = ['cone', 'crate', 'ball']
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.19
    const r = 1.72 + (i % 3) * 0.14
    out.push({ kind: kinds[i % 3], x: Math.cos(a) * r, z: Math.sin(a) * r })
  }
  for (let i = 0; i < 8; i++) {
    out.push({ kind: kinds[(i + 1) % 3], x: -1.25 + i * 0.36, z: 1.02 + (i % 2 ? 0.34 : -0.05) })
  }
  return out // 24 props
}

const tmpV = new THREE.Vector3()
const tmpV2 = new THREE.Vector3()

export default function Drive() {
  const { camera } = useThree()
  const car = useRef()
  const bodyG = useRef()
  const wheelFL = useRef(); const wheelFR = useRef(); const wheelRL = useRef(); const wheelRR = useRef()
  const steerFL = useRef(); const steerFR = useRef()
  const lampMats = useRef([])
  const spots = useRef([])
  const glowSprites = useRef([])
  const propMeshes = useRef([])
  const skidPool = useRef([])
  const smokePool = useRef([])

  const sim = useRef(null)
  if (!sim.current) {
    sim.current = {
      pos: new THREE.Vector2(0, 1.62),
      vel: new THREE.Vector2(0, 0),
      heading: Math.PI,
      steerVis: 0,
      wheelSpin: 0,
      acc: 0,
      dropT: 0,
      landed: false,
      camBlend: 0,
      camFrom: new THREE.Vector3(),
      lookFrom: new THREE.Vector3(),
      look: new THREE.Vector3(0, 0.4, 0),
      exitT: -1,
      skidIdx: 0,
      smokeIdx: 0,
      smokeAcc: 0,
      world: null,
      bodies: [],
      carBody: null,
      starts: [],
    }
  }
  const layout = useMemo(propLayout, [])
  const skids = useMemo(() => Array.from({ length: 110 }, () => ({ t: 99 })), [])
  const smokes = useMemo(() => Array.from({ length: 60 }, () => ({ t: 99, vx: 0, vy: 0, vz: 0 })), [])

  /* ---- cannon world + props (lazy chunk, sleep when idle) ---- */
  useEffect(() => {
    const s = sim.current
    const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -7.5, 0) })
    world.broadphase = new CANNON.SAPBroadphase(world)
    world.allowSleep = true
    world.defaultContactMaterial.friction = 0.55
    world.defaultContactMaterial.restitution = 0.25
    const ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() })
    ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0)
    ground.position.set(0, GROUND_Y, 0)
    world.addBody(ground)
    /* static colliders so props rest against trees/lanterns too */
    COLLIDERS.forEach(([x, z, r]) => {
      const b = new CANNON.Body({ mass: 0, shape: new CANNON.Sphere(r) })
      b.position.set(x, GROUND_Y + r * 0.6, z)
      world.addBody(b)
    })
    s.bodies = layout.map((p) => {
      let shape
      let y
      if (p.kind === 'ball') { shape = new CANNON.Sphere(0.11); y = GROUND_Y + 0.11 }
      else if (p.kind === 'crate') { shape = new CANNON.Box(new CANNON.Vec3(0.11, 0.11, 0.11)); y = GROUND_Y + 0.11 }
      else { shape = new CANNON.Cylinder(0.02, 0.11, 0.26, 8); y = GROUND_Y + 0.13 }
      const b = new CANNON.Body({ mass: p.kind === 'crate' ? 0.7 : 0.35, shape, position: new CANNON.Vec3(p.x, y, p.z) })
      /* cannon-es Cylinder axis is already Y, matching the cone mesh */
      b.allowSleep = true
      b.sleepSpeedLimit = 0.18
      b.sleepTimeLimit = 0.5
      b.linearDamping = 0.25
      b.angularDamping = 0.35
      world.addBody(b)
      return b
    })
    s.starts = layout.map((p) => ({ x: p.x, z: p.z }))
    /* kinematic car sphere that shoves props */
    const carBody = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, shape: new CANNON.Sphere(0.34) })
    carBody.position.set(s.pos.x, GROUND_Y + 0.2, s.pos.y)
    world.addBody(carBody)
    s.world = world
    s.carBody = carBody
    driveState.active = true
    driveState.exiting = false
    driveState.knocked = 0
    return () => {
      driveState.active = false
      audio.engineStop()
      s.bodies.forEach((b) => world.removeBody(b))
      world.removeBody(carBody)
      world.removeBody(ground)
      s.world = null
      s.bodies = []
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* entry: remember camera, glide handled in frame loop */
  useEffect(() => {
    const s = sim.current
    s.camFrom.copy(camera.position)
    s.lookFrom.set(0, 0.9, 0)
    s.camBlend = 0
    s.dropT = 0
    s.landed = false
    audio.engineStart()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function spawnSmoke(x, y, z, big = false, color) {
    const i = sim.current.smokeIdx++ % smokes.length
    const p = smokes[i]
    p.t = 0
    p.big = big
    p.vx = (Math.random() - 0.5) * 0.35
    p.vy = 0.45 + Math.random() * 0.4
    p.vz = (Math.random() - 0.5) * 0.35
    const m = smokePool.current[i]
    if (m) {
      m.position.set(x, y, z)
      m.visible = true
      if (color) m.material.color.set(color)
    }
  }
  function spawnSkid(x, z, heading) {
    const i = sim.current.skidIdx++ % skids.length
    skids[i].t = 0
    const m = skidPool.current[i]
    if (m) {
      m.position.set(x, GROUND_Y + 0.012, z)
      m.rotation.set(-Math.PI / 2, 0, -heading)
      m.visible = true
    }
  }

  function physicsStep(dt) {
    const s = sim.current
    const inp = driveState.exiting ? { throttle: 0, steer: 0, drift: false } : driveState.input
    const fwd = tmpV.set(Math.sin(s.heading), 0, Math.cos(s.heading))
    const fwd2 = new THREE.Vector2(fwd.x, fwd.z)
    const right2 = new THREE.Vector2(fwd2.y, -fwd2.x)
    let fSpeed = s.vel.dot(fwd2)
    let lSpeed = s.vel.dot(right2)

    /* throttle / brake / reverse */
    if (inp.throttle > 0) fSpeed += ACCEL * inp.throttle * dt
    else if (inp.throttle < 0) {
      fSpeed += (fSpeed > 0.25 ? -ACCEL * 1.5 : -ACCEL * 0.62) * -inp.throttle * dt
    }
    /* drag + rolling resistance */
    fSpeed -= fSpeed * 0.55 * dt
    if (!inp.throttle) fSpeed -= Math.sign(fSpeed) * Math.min(Math.abs(fSpeed), 0.7 * dt)
    fSpeed = THREE.MathUtils.clamp(fSpeed, -MAX_REVERSE, MAX_SPEED)

    /* steering scales with speed, flips in reverse */
    const speedFactor = Math.min(1, Math.abs(fSpeed) / 1.1)
    const drift = inp.drift && Math.abs(fSpeed) > 0.55
    driveState.drifting = drift
    if (Math.abs(fSpeed) > 0.04) {
      s.heading += inp.steer * (drift ? 3.1 : 2.25) * speedFactor * Math.sign(fSpeed) * dt
    }
    s.steerVis += (inp.steer - s.steerVis) * Math.min(1, dt * 10)

    /* lateral grip: kill sideways velocity (less while drifting) */
    const grip = drift ? 0.35 : 0.9
    lSpeed *= Math.pow(1 - grip, dt * 7.5)

    const nf = new THREE.Vector2(Math.sin(s.heading), Math.cos(s.heading))
    const nr = new THREE.Vector2(nf.y, -nf.x)
    s.vel.copy(nf.multiplyScalar(fSpeed).add(nr.multiplyScalar(lSpeed)))
    s.pos.addScaledVector(s.vel, dt)

    /* static colliders: circle push-out + bounce */
    for (const [cx, cz, r] of COLLIDERS) {
      const dx = s.pos.x - cx
      const dz = s.pos.y - cz
      const d = Math.hypot(dx, dz)
      const min = r + 0.27
      if (d > 0.0001 && d < min) {
        const nx = dx / d
        const nz = dz / d
        s.pos.set(cx + nx * min, cz + nz * min)
        const vn = s.vel.x * nx + s.vel.y * nz
        if (vn < 0) {
          s.vel.x -= 1.45 * vn * nx
          s.vel.y -= 1.45 * vn * nz
        }
      }
    }
    /* island edge: soft circular boundary, never leaves */
    const dc = s.pos.length()
    if (dc > BOUND_R) {
      const n = s.pos.clone().divideScalar(dc)
      s.pos.copy(n.multiplyScalar(BOUND_R))
      const vn = s.vel.dot(n)
      if (vn > 0) s.vel.addScaledVector(n, -1.5 * vn)
    }

    driveState.speed = fSpeed
    driveState.speed01 = Math.min(1, Math.abs(fSpeed) / MAX_SPEED)
    driveState.pos.x = s.pos.x
    driveState.pos.z = s.pos.y
    driveState.heading = s.heading

    /* cannon: kinematic car sphere follows, props react */
    if (s.world && s.carBody) {
      s.carBody.position.set(s.pos.x, GROUND_Y + 0.2, s.pos.y)
      s.carBody.velocity.set(s.vel.x * 1.7, 0, s.vel.y * 1.7)
      s.world.step(STEP)
      let knocked = 0
      s.bodies.forEach((b, i) => {
        const st = s.starts[i]
        if (Math.hypot(b.position.x - st.x, b.position.z - st.z) > 0.32) knocked += 1
        const m = propMeshes.current[i]
        if (m) {
          m.position.set(b.position.x, b.position.y, b.position.z)
          m.quaternion.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w)
        }
      })
      driveState.knocked = knocked
    }
  }

  useFrame((_, delta) => {
    const s = sim.current
    const dt = Math.min(0.05, delta)
    const reduced = reducedMotion()

    /* fixed-step physics */
    s.acc += dt
    let guard = 0
    while (s.acc >= STEP && guard < 5) {
      physicsStep(STEP)
      s.acc -= STEP
      guard += 1
    }
    if (guard === 5) s.acc = 0

    /* drop-in bounce */
    s.dropT = Math.min(1, s.dropT + dt / 0.7)
    const dropEase = reduced ? 1 : gsap.parseEase('bounce.out')(s.dropT)
    const dropY = (1 - dropEase) * 3.2
    if (!s.landed && s.dropT >= 1) {
      s.landed = true
      for (let i = 0; i < 14; i++) {
        spawnSmoke(s.pos.x + (Math.random() - 0.5) * 0.7, GROUND_Y + 0.08, s.pos.y + (Math.random() - 0.5) * 0.7, true, '#d8c9ae')
      }
    }

    /* car transform + juice */
    const fSpeed = driveState.speed
    s.wheelSpin += (fSpeed / 0.11) * dt
    if (car.current) {
      car.current.position.set(s.pos.x, GROUND_Y + dropY, s.pos.y)
      car.current.rotation.y = s.heading
    }
    if (bodyG.current) {
      const roll = THREE.MathUtils.clamp(-s.steerVis * driveState.speed01 * 0.14, -0.14, 0.14)
      const pitch = THREE.MathUtils.clamp(-driveState.input.throttle * 0.045 + (driveState.drifting ? 0.02 : 0), -0.07, 0.07)
      bodyG.current.rotation.z += (roll - bodyG.current.rotation.z) * Math.min(1, dt * 8)
      bodyG.current.rotation.x += (pitch - bodyG.current.rotation.x) * Math.min(1, dt * 8)
      bodyG.current.position.y = Math.sin(performance.now() * 0.02) * 0.004 * driveState.speed01
    }
    ;[wheelFL, wheelFR, wheelRL, wheelRR].forEach((w) => { if (w.current) w.current.rotation.x = s.wheelSpin })
    ;[steerFL, steerFR].forEach((w) => { if (w.current) w.current.rotation.y = s.steerVis * 0.44 }) // ~25deg

    /* skid marks + tire smoke while drifting */
    if (driveState.drifting && s.landed) {
      const back = tmpV.set(Math.sin(s.heading), 0, Math.cos(s.heading)).multiplyScalar(-0.24)
      const side = tmpV2.set(Math.cos(s.heading), 0, -Math.sin(s.heading))
      ;[-0.17, 0.17].forEach((o) => {
        spawnSkid(s.pos.x + back.x + side.x * o, s.pos.y + back.z + side.z * o, s.heading)
      })
      s.smokeAcc += dt
      while (s.smokeAcc > 0.03) {
        s.smokeAcc -= 0.03
        spawnSmoke(
          s.pos.x + back.x + (Math.random() - 0.5) * 0.35,
          GROUND_Y + 0.1,
          s.pos.y + back.z + (Math.random() - 0.5) * 0.35,
          false, '#e8ecf4'
        )
      }
    }
    skids.forEach((p, i) => {
      const m = skidPool.current[i]
      if (!m || p.t > 3) { if (m) m.visible = false; return }
      p.t += dt
      m.material.opacity = 0.5 * Math.max(0, 1 - p.t / 3)
    })
    smokes.forEach((p, i) => {
      const m = smokePool.current[i]
      if (!m || p.t > 1) { if (m) m.visible = false; return }
      p.t += dt / (p.big ? 0.9 : 0.7)
      m.position.x += p.vx * dt
      m.position.y += p.vy * dt
      m.position.z += p.vz * dt
      const sc = (p.big ? 0.34 : 0.2) + p.t * 0.55
      m.scale.set(sc, sc, 1)
      m.material.opacity = 0.34 * Math.max(0, 1 - p.t)
    })

    /* headlights at night */
    const night = appStore.get().weather === 'night' || env.lamp > 1.85
    lampMats.current.forEach((m) => { if (m) m.emissiveIntensity += ((night ? 5.5 : 1.6) - m.emissiveIntensity) * dt * 5 })
    spots.current.forEach((l) => { if (l) l.intensity += ((night ? 14 : 0) - l.intensity) * dt * 5 })
    glowSprites.current.forEach((sp) => { if (sp) sp.material.opacity += ((night ? 0.85 : 0.18) - sp.material.opacity) * dt * 5 })

    /* engine sound follows speed */
    audio.engineUpdate(driveState.speed01, driveState.input.throttle)

    /* ---- camera ---- */
    const fwd = tmpV.set(Math.sin(s.heading), 0, Math.cos(s.heading))
    if (driveState.exiting) {
      s.exitT = Math.min(1, (s.exitT < 0 ? 0 : s.exitT) + dt / 1.2)
      const e = gsap.parseEase('power3.inOut')(s.exitT)
      if (!s.exitFrom) {
        s.exitFrom = camera.position.clone()
        s.exitLookFrom = s.look.clone()
      }
      camera.position.lerpVectors(s.exitFrom, tmpV2.set(0, 1.5, 8.6), e)
      s.look.lerpVectors(s.exitLookFrom, tmpV2.set(0, 0.9, 0), e)
      camera.lookAt(s.look)
      camera.fov += (46 - camera.fov) * Math.min(1, dt * 4)
      camera.updateProjectionMatrix()
      if (s.exitT >= 1) {
        driveState.exiting = false
        s.exitFrom = null
        s.exitT = -1
        appStore.set({ mode: 'explore' })
      }
      return
    }
    const chasePos = tmpV2.set(
      s.pos.x - fwd.x * 3.7,
      GROUND_Y + 2.05,
      s.pos.y - fwd.z * 3.7
    )
    const chaseLook = new THREE.Vector3(s.pos.x + fwd.x * 1.1, GROUND_Y + 0.45, s.pos.y + fwd.z * 1.1)
    if (s.camBlend < 1) {
      s.camBlend = Math.min(1, s.camBlend + dt / 1.2)
      const e = gsap.parseEase('power3.inOut')(s.camBlend)
      camera.position.lerpVectors(s.camFrom, chasePos, e)
      s.look.lerpVectors(s.lookFrom, chaseLook, e)
    } else {
      camera.position.lerp(chasePos, 1 - Math.exp(-dt * 5))       // ~.08 @60fps
      s.look.lerp(chaseLook, 1 - Math.exp(-dt * 7.6))            // ~.12 @60fps
    }
    if (!reduced && driveState.speed01 > 0.82) {
      camera.position.x += (Math.random() - 0.5) * 0.02
      camera.position.y += (Math.random() - 0.5) * 0.016
    }
    camera.lookAt(s.look)
    const targetFov = 55 + driveState.speed01 * 13
    if (Math.abs(camera.fov - targetFov) > 0.02) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 3.2)
      camera.updateProjectionMatrix()
    }
  })

  const wheel = (x, z, steerRef, spinRef) => (
    <group position={[x, 0.11, z]}>
      <group ref={steerRef}>
        <group ref={spinRef}>
          <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.11, 0.11, 0.09, 18]} />
            <meshStandardMaterial color="#1c1f26" roughness={0.85} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.055, 0.095, 12]} />
            <meshStandardMaterial color="#e8ecf4" roughness={0.35} metalness={0.5} />
          </mesh>
          <mesh position={[x > 0 ? 0.05 : -0.05, 0, 0]}>
            <boxGeometry args={[0.012, 0.17, 0.035]} />
            <meshStandardMaterial color="#fb7185" roughness={0.4} />
          </mesh>
        </group>
      </group>
    </group>
  )

  return (
    <group>
      {/* car — forward is +z local, heading rotates group */}
      <group ref={car}>
        <group ref={bodyG}>
          {/* lower body */}
          <mesh castShadow position={[0, 0.2, 0]}>
            <boxGeometry args={[0.42, 0.17, 0.78]} />
            <meshPhysicalMaterial color="#fb7185" roughness={0.28} clearcoat={0.8} />
          </mesh>
          {/* nose taper */}
          <mesh castShadow position={[0, 0.16, 0.42]} rotation={[0.32, 0, 0]}>
            <boxGeometry args={[0.4, 0.12, 0.18]} />
            <meshPhysicalMaterial color="#f43f5e" roughness={0.3} clearcoat={0.8} />
          </mesh>
          {/* cabin */}
          <mesh castShadow position={[0, 0.37, -0.05]}>
            <boxGeometry args={[0.36, 0.19, 0.42]} />
            <meshPhysicalMaterial color="#164e63" roughness={0.12} metalness={0.1} clearcoat={1} />
          </mesh>
          <mesh position={[0, 0.475, -0.05]}>
            <boxGeometry args={[0.38, 0.035, 0.44]} />
            <meshStandardMaterial color="#5eead4" roughness={0.35} emissive="#134e4a" emissiveIntensity={0.5} />
          </mesh>
          {/* cyan racing stripe */}
          <mesh position={[0, 0.29, 0.18]}>
            <boxGeometry args={[0.13, 0.012, 0.62]} />
            <meshBasicMaterial color="#5eead4" toneMapped={false} />
          </mesh>
          {/* spoiler */}
          <mesh position={[-0.15, 0.36, -0.4]}><boxGeometry args={[0.04, 0.14, 0.04]} /><meshStandardMaterial color="#1c1f26" roughness={0.6} /></mesh>
          <mesh position={[0.15, 0.36, -0.4]}><boxGeometry args={[0.04, 0.14, 0.04]} /><meshStandardMaterial color="#1c1f26" roughness={0.6} /></mesh>
          <mesh castShadow position={[0, 0.45, -0.42]} rotation={[-0.18, 0, 0]}>
            <boxGeometry args={[0.48, 0.035, 0.16]} />
            <meshPhysicalMaterial color="#0ea5b7" roughness={0.3} clearcoat={0.7} />
          </mesh>
          {/* headlights */}
          {[-0.14, 0.14].map((x, i) => (
            <group key={x} position={[x, 0.22, 0.46]}>
              <mesh>
                <sphereGeometry args={[0.045, 14, 14]} />
                <meshStandardMaterial ref={(m) => { lampMats.current[i] = m }} color="#fff7d6" emissive="#ffe9a3" emissiveIntensity={1.6} />
              </mesh>
              <sprite ref={(sp) => { glowSprites.current[i] = sp }} scale={[0.34, 0.34, 1]}>
                <spriteMaterial color="#ffe9a3" transparent opacity={0.18} depthWrite={false} />
              </sprite>
              <spotLight
                ref={(l) => { spots.current[i] = l }}
                position={[0, 0.05, 0.05]}
                angle={0.55}
                penumbra={0.7}
                distance={6}
                intensity={0}
                color="#ffe9a3"
                target-position={[x * 2.2, -0.25, 3.2]}
              />
            </group>
          ))}
          {/* tail lights */}
          {[-0.15, 0.15].map((x) => (
            <mesh key={x} position={[x, 0.24, -0.4]}>
              <boxGeometry args={[0.1, 0.045, 0.02]} />
              <meshBasicMaterial color="#ff2244" toneMapped={false} />
            </mesh>
          ))}
          {/* bumpers + exhaust */}
          <mesh position={[0, 0.1, 0.44]}><boxGeometry args={[0.44, 0.08, 0.07]} /><meshStandardMaterial color="#1c1f26" roughness={0.7} /></mesh>
          <mesh position={[0, 0.1, -0.42]}><boxGeometry args={[0.44, 0.08, 0.07]} /><meshStandardMaterial color="#1c1f26" roughness={0.7} /></mesh>
          <mesh position={[0.13, 0.09, -0.47]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.032, 0.032, 0.09, 10]} />
            <meshStandardMaterial color="#9aa3ad" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
        {wheel(-0.22, 0.27, steerFL, wheelFL)}
        {wheel(0.22, 0.27, steerFR, wheelFR)}
        {wheel(-0.22, -0.27, null, wheelRL)}
        {wheel(0.22, -0.27, null, wheelRR)}
      </group>

      {/* knockable props */}
      {layout.map((p, i) => (
        <mesh key={i} ref={(m) => { propMeshes.current[i] = m }} castShadow position={[p.x, GROUND_Y + 0.12, p.z]}>
          {p.kind === 'ball' && <sphereGeometry args={[0.11, 18, 18]} />}
          {p.kind === 'crate' && <boxGeometry args={[0.22, 0.22, 0.22]} />}
          {p.kind === 'cone' && <coneGeometry args={[0.11, 0.26, 14]} />}
          <meshStandardMaterial
            color={p.kind === 'cone' ? '#fb923c' : p.kind === 'crate' ? '#b07a45' : i % 2 ? '#5eead4' : '#fb7185'}
            roughness={0.55}
          />
        </mesh>
      ))}

      {/* skid mark pool */}
      {skids.map((_, i) => (
        <mesh key={`s${i}`} ref={(m) => { skidPool.current[i] = m }} visible={false} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.07, 0.3]} />
          <meshBasicMaterial color="#14161c" transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
      {/* tire smoke / dust pool */}
      {smokes.map((_, i) => (
        <sprite key={`p${i}`} ref={(m) => { smokePool.current[i] = m }} visible={false}>
          <spriteMaterial color="#e8ecf4" transparent opacity={0} depthWrite={false} />
        </sprite>
      ))}
    </group>
  )
}
