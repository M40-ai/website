import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export function SceneCamera({ scrollProgress = 0 }) {
  const { camera } = useThree()
  const targetPosition = useRef(new THREE.Vector3(0, 0, 8))
  const currentOffset = useRef(0)
  
  useEffect(() => {
    // Initial camera setup
    camera.position.set(0, 0, 8)
    camera.lookAt(0, 0, 0)
  }, [camera])
  
  useFrame((state, delta) => {
    // Smooth camera movement based on scroll
    const targetZ = 8 - scrollProgress * 2
    const targetY = scrollProgress * 1
    
    // Lerp for smooth transition
    camera.position.z += (targetZ - camera.position.z) * 0.05
    camera.position.y += (targetY - camera.position.y) * 0.05
    
    // Subtle parallax based on mouse
    const mouseX = state.pointer.x * 0.5
    const mouseY = state.pointer.y * 0.3
    
    camera.position.x += (mouseX - camera.position.x) * 0.02
    camera.position.y += ((mouseY + targetY) - camera.position.y) * 0.02
    
    camera.lookAt(0, 0, 0)
  })
  
  return null
}
