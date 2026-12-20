import { Suspense, lazy } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './Scene.jsx'
import { quality } from '../core/quality.js'

const Effects = lazy(() => import('./Effects.jsx'))

export default function Stage({ scorpio, scrollRef, mouseRef, dragRef }) {
  const aspect = typeof window !== 'undefined' ? window.innerWidth / window.innerHeight : 1.6
  const dist = aspect < 0.75 ? 1.72 : aspect < 1.15 ? 1.3 : 1
  return (
    <Canvas
      shadows="soft"
      dpr={[1, quality.get().dprCap]}
      camera={{ position: [0, 1.5 * dist, 8.6 * dist], fov: 46, near: 0.1, far: 90 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = 4 // ACESFilmicToneMapping
        gl.toneMappingExposure = 1.14
      }}
    >
      <Suspense fallback={null}>
        <Scene scorpio={scorpio} scrollRef={scrollRef} mouseRef={mouseRef} dragRef={dragRef} />
        <Effects />
      </Suspense>
    </Canvas>
  )
}
