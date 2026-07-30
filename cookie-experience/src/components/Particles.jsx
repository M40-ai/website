import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Particles({ count = 100 }) {
  const meshRef = useRef()
  
  const particlesData = useMemo(() => {
    const data = []
    for (let i = 0; i < count; i++) {
      data.push({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 10 - 5
        ],
        speed: 0.02 + Math.random() * 0.03,
        size: 0.02 + Math.random() * 0.03,
        opacity: 0.1 + Math.random() * 0.3
      })
    }
    return data
  }, [count])
  
  useFrame((state) => {
    if (!meshRef.current) return
    
    const time = state.clock.elapsedTime
    
    particlesData.forEach((particle, index) => {
      const particleMesh = meshRef.current.children[index]
      if (particleMesh) {
        // Slow upward drift
        particleMesh.position.y += particle.speed
        particleMesh.rotation.x += particle.speed * 0.5
        particleMesh.rotation.y += particle.speed * 0.3
        
        // Reset when too high
        if (particleMesh.position.y > 10) {
          particleMesh.position.y = -10
        }
        
        // Subtle pulsing
        const scale = 1 + Math.sin(time * 2 + index) * 0.2
        particleMesh.scale.set(scale, scale, scale)
      }
    })
  })
  
  return (
    <group ref={meshRef}>
      {particlesData.map((data, index) => (
        <mesh key={index} position={data.position}>
          <sphereGeometry args={[data.size, 8, 8]} />
          <meshStandardMaterial
            color="#f5e6d3"
            transparent
            opacity={data.opacity}
            emissive="#f5e6d3"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}
