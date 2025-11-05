'use client'

import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh, Group } from 'three'

// Animated dots component
function AnimatedDots() {
  const dotRefs = [useRef<Mesh>(null), useRef<Mesh>(null), useRef<Mesh>(null)]
  
  useFrame((state) => {
    const time = state.clock.elapsedTime
    dotRefs.forEach((ref, i) => {
      if (ref.current) {
        const delay = i * 0.3
        const opacity = 0.3 + Math.sin(time * 2 + delay) * 0.7
        if (ref.current.material) {
          (ref.current.material as any).opacity = opacity
        }
      }
    })
  })
  
  return (
    <group position={[0, 0.5, 0]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={dotRefs[i]} position={[(i - 1) * 0.15, 0, 0]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial
            color="#00ff41"
            emissive="#00ff41"
            emissiveIntensity={1.0}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}

// Hacker-themed loading spinner for use inside Canvas
export default function LoadingSpinner() {
  const outerRingRef = useRef<Mesh>(null)
  const innerRingRef = useRef<Mesh>(null)
  const scanlineRef = useRef<Group>(null)
  const pulseRef = useRef<Mesh>(null)
  
  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    // Rotate outer ring
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = time * 2
    }
    
    // Rotate inner ring in opposite direction
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -time * 1.5
    }
    
    // Animate scanline
    if (scanlineRef.current) {
      scanlineRef.current.position.y = Math.sin(time * 3) * 0.5
    }
    
    // Pulse effect
    if (pulseRef.current) {
      const scale = 1 + Math.sin(time * 4) * 0.2
      pulseRef.current.scale.setScalar(scale)
      const opacity = 0.5 + Math.sin(time * 4) * 0.3
      if (pulseRef.current.material) {
        (pulseRef.current.material as any).opacity = opacity
      }
    }
  })

  return (
    <group>
      {/* Pulse ring - hacker glow effect */}
      <mesh ref={pulseRef}>
        <torusGeometry args={[0.35, 0.08, 16, 100]} />
        <meshStandardMaterial
          color="#00ff41"
          emissive="#00ff41"
          emissiveIntensity={1.5}
          transparent
          opacity={0.5}
        />
      </mesh>
      
      {/* Outer rotating ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[0.3, 0.05, 16, 100]} />
        <meshStandardMaterial
          color="#00ff41"
          emissive="#00ff41"
          emissiveIntensity={1.2}
          transparent
          opacity={0.9}
        />
      </mesh>
      
      {/* Inner counter-rotating ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[0.2, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#00ff88"
          emissive="#00ff88"
          emissiveIntensity={0.8}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      {/* Scanline effect */}
      <group ref={scanlineRef}>
        <mesh>
          <planeGeometry args={[0.6, 0.02]} />
          <meshBasicMaterial
            color="#00ff41"
            transparent
            opacity={0.6}
          />
        </mesh>
      </group>
      
      {/* Hacker-style grid pattern */}
      <mesh>
        <planeGeometry args={[0.5, 0.5]} />
        <meshBasicMaterial
          color="#00ff41"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>
      
      {/* Loading dots - animated hacker style */}
      <AnimatedDots />
    </group>
  )
}

