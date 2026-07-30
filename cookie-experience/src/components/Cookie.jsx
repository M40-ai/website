import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export function Cookie({ position = [0, 0, 0], scale = 1, rotationSpeed = 0.005 }) {
  const meshRef = useRef()
  const chocolateChipsRef = useRef()
  const { viewport } = useThree()
  
  // Create cookie geometry with better detail
  const cookieGeometry = useMemo(() => {
    const geometry = new THREE.CylinderGeometry(1, 1, 0.15, 32, 1)
    
    // Add slight irregularity to make it look more organic
    const positions = geometry.attributes.position.array
    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i]
      const y = positions[i + 1]
      const z = positions[i + 2]
      
      // Add subtle edge variation
      if (Math.abs(z) > 0.05) {
        const angle = Math.atan2(y, x)
        const irregularity = Math.sin(angle * 8) * 0.02
        positions[i] = x * (1 + irregularity * 0.1)
        positions[i + 1] = y * (1 + irregularity * 0.1)
      }
    }
    geometry.attributes.position.needsUpdate = true
    
    return geometry
  }, [])
  
  // Create chocolate chips
  const chocolateChips = useMemo(() => {
    const chips = []
    const chipCount = 12
    
    for (let i = 0; i < chipCount; i++) {
      const angle = (i / chipCount) * Math.PI * 2
      const radius = 0.5 + Math.random() * 0.2
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      
      chips.push({
        position: [x, y, 0.08],
        scale: 0.08 + Math.random() * 0.04,
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]
      })
    }
    
    // Add some random chips in the center
    for (let i = 0; i < 4; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = Math.random() * 0.3
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      
      chips.push({
        position: [x, y, 0.08],
        scale: 0.06 + Math.random() * 0.03,
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]
      })
    }
    
    return chips
  }, [])
  
  useFrame((state) => {
    if (!meshRef.current) return
    
    const time = state.clock.elapsedTime
    
    // Subtle floating animation
    meshRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.05
    
    // Gentle rotation
    meshRef.current.rotation.z += rotationSpeed
    meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.05
    meshRef.current.rotation.y = Math.sin(time * 0.2) * 0.05
    
    // Breathing effect
    const breathe = 1 + Math.sin(time * 0.8) * 0.005
    meshRef.current.scale.set(scale * breathe, scale * breathe, scale * breathe)
  })
  
  return (
    <group ref={meshRef} position={position}>
      {/* Main cookie body */}
      <mesh geometry={cookieGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color="#d4a76a"
          roughness={0.7}
          metalness={0.1}
          emissive="#8b6f47"
          emissiveIntensity={0.1}
        />
      </mesh>
      
      {/* Edge highlight for depth */}
      <mesh position={[0, 0, -0.08]} rotation={[Math.PI, 0, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.02, 32]} />
        <meshStandardMaterial
          color="#c9995a"
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>
      
      {/* Chocolate chips */}
      {chocolateChips.map((chip, index) => (
        <mesh
          key={index}
          position={chip.position}
          rotation={chip.rotation}
          scale={chip.scale}
          castShadow
        >
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            color="#3d2817"
            roughness={0.8}
            metalness={0.05}
            emissive="#1a0f0a"
            emissiveIntensity={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}
