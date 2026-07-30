import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, DepthOfField } from '@react-three/postprocessing'
import { Suspense } from 'react'
import { Cookie } from './Cookie'
import { Particles } from './Particles'
import { Lighting } from './Lighting'
import { SceneCamera } from './SceneCamera'

export default function Scene3D({ scrollProgress = 0, cookiePosition = [0, 2, 0], cookieScale = 1 }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      performance={{ min: 0.5 }}
    >
      <Suspense fallback={null}>
        {/* Lighting setup */}
        <Lighting />
        
        {/* Camera controller */}
        <SceneCamera scrollProgress={scrollProgress} />
        
        {/* Floating particles */}
        <Particles count={80} />
        
        {/* Main cookie */}
        <Cookie 
          position={cookiePosition} 
          scale={cookieScale}
          rotationSpeed={0.003}
        />
        
        {/* Post-processing effects */}
        <EffectComposer disableNormalPass>
          <Bloom
            luminanceThreshold={0.8}
            luminanceSmoothing={0.9}
            height={300}
            intensity={0.3}
          />
          <DepthOfField
            focusDistance={0}
            focalLength={0.02}
            bokehScale={2}
            height={480}
          />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}
