'use client'

import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { Mesh } from 'three'
import * as THREE from 'three'
import LoadingSpinner from './LoadingSpinner'

interface EarthProps {
  isHovered?: boolean
}

export default function Earth({ isHovered = false }: EarthProps) {
  const meshRef = useRef<Mesh>(null)
  const [isLoading, setIsLoading] = useState(true)
  
  // Load world map texture - using a free public texture
  // drei's useTexture will handle loading errors gracefully
  const [earthTexture, normalMap] = useTexture([
    'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',
    'https://threejs.org/examples/textures/planets/earth_normal_2048.jpg',
  ])

  // Handle texture loading state - check if textures are actually loaded
  useEffect(() => {
    // Check if textures have image data loaded
    if (earthTexture && normalMap && earthTexture.image && normalMap.image) {
      // Check if images are loaded (complete or have width/height)
      if (earthTexture.image.complete && normalMap.image.complete) {
        setIsLoading(false)
      } else {
        // Wait for images to load
        const checkLoaded = () => {
          if (earthTexture.image.complete && normalMap.image.complete) {
            setIsLoading(false)
          }
        }
        earthTexture.image.addEventListener('load', checkLoaded)
        normalMap.image.addEventListener('load', checkLoaded)
        
        return () => {
          earthTexture.image.removeEventListener('load', checkLoaded)
          normalMap.image.removeEventListener('load', checkLoaded)
        }
      }
    }
  }, [earthTexture, normalMap])
  
  // Timeout fallback - show map after 2 seconds even if textures aren't fully loaded
  // This reduces perceived loading time
  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    
    return () => clearTimeout(timeout)
  }, [])

  // No automatic rotation - only rotate based on user interaction
  // The rotation is now controlled by OrbitControls only

  // Convert lat/lng to 3D coordinates on a sphere
  const latLngToVector3 = (lat: number, lng: number, radius: number = 1) => {
    const phi = (90 - lat) * (Math.PI / 180)
    const theta = (lng + 180) * (Math.PI / 180)
    
    return new THREE.Vector3(
      -radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    )
  }

  return (
    <group>
      {/* Show loading overlay while textures are loading */}
      {isLoading && <LoadingSpinner />}
      
      {/* Earth sphere with world map texture - visible with hacker theme */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={earthTexture || undefined}
          normalMap={normalMap || undefined}
          roughness={0.8}
          metalness={0.2}
          color={isLoading ? "#00ff41" : "#ffffff"}
          emissive={isLoading ? "#00ff41" : "#000000"}
          emissiveIntensity={isLoading ? 0.3 : 0}
        />
      </mesh>
      
      {/* Hacker-style grid overlay - neon green wireframe (subtle) */}
      <mesh>
        <sphereGeometry args={[1.001, 32, 32]} />
        <meshBasicMaterial
          color="#00ff41"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>
      
      {/* Additional glow effect (very subtle) */}
      <mesh>
        <sphereGeometry args={[1.002, 16, 16]} />
        <meshBasicMaterial
          color="#00ff41"
          wireframe
          transparent
          opacity={0.02}
        />
      </mesh>
    </group>
  )
}
