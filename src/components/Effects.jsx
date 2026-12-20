/* Step 5: bloom post-processing (lazy-loaded chunk).
   Intensity breathes with bass while music plays; quality governor
   can switch it off (low-end/mobile start with bloom off). */
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { audio } from '../core/audio.js'
import { appStore } from '../core/state.js'
import { useQuality } from '../core/quality.js'
import { env } from '../core/weather.js'

export default function Effects() {
  const bloom = useRef()
  const enabled = useQuality((q) => q.bloom)
  useFrame(() => {
    if (!bloom.current) return
    const on = appStore.get().musicOn
    const target = (on ? 0.55 + audio.bands.bass * 0.5 : 0.42) + env.bloom + env.flash * 0.3
    bloom.current.intensity += (target - bloom.current.intensity) * 0.18
  })
  if (!enabled) return null
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        ref={bloom}
        intensity={0.42}
        luminanceThreshold={0.55}
        luminanceSmoothing={0.35}
        mipmapBlur
      />
      <Vignette darkness={0.42} offset={0.28} />
    </EffectComposer>
  )
}
