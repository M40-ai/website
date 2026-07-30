import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export function Lighting() {
  const directionalLightRef = useRef()
  const ambientLightRef = useRef()
  const fillLightRef = useRef()
  
  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    // Subtle light movement for dynamic feel
    if (directionalLightRef.current) {
      directionalLightRef.current.position.x = Math.sin(time * 0.1) * 2
      directionalLightRef.current.position.z = Math.cos(time * 0.1) * 2
    }
    
    // Gentle intensity variation
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = 0.5 + Math.sin(time * 0.2) * 0.1
    }
  })
  
  return (
    <>
      {/* Main directional light - warm cookie tones */}
      <directionalLight
        ref={directionalLightRef}
        position={[5, 8, 5]}
        intensity={1.2}
        color="#fff5e6"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      {/* Ambient light for base illumination */}
      <ambientLight ref={ambientLightRef} intensity={0.6} color="#ffe4c4" />
      
      {/* Fill light from opposite side */}
      <directionalLight
        ref={fillLightRef}
        position={[-3, 4, -2]}
        intensity={0.4}
        color="#ffdab9"
      />
      
      {/* Rim light for edge definition */}
      <directionalLight
        position={[0, -2, -5]}
        intensity={0.3}
        color="#ffefd5"
      />
      
      {/* Top light for highlights */}
      <pointLight
        position={[0, 10, 0]}
        intensity={0.5}
        color="#fff8dc"
        distance={20}
      />
    </>
  )
}
