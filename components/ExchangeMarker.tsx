'use client'

import { useRef, useEffect, useState } from 'react'
import { Mesh, Vector3 } from 'three'
import { useFrame } from '@react-three/fiber'
import { Exchange } from '@/types'
import { useLatencyStore } from '@/store/latencyStore'

interface ExchangeMarkerProps {
  exchange: Exchange
  isSelected: boolean
}

const latLngToVector3 = (lat: number, lng: number, radius: number = 1.02): Vector3 => {
  // Convert latitude/longitude to spherical coordinates
  // phi: polar angle (0 at north pole, π at south pole)
  // theta: azimuthal angle (0 at prime meridian, increasing eastward)
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180) // Add 180 to match texture orientation
  
  // Convert to 3D Cartesian coordinates
  // Standard spherical to Cartesian conversion
  // Negating x to match Earth texture orientation (texture has longitude 0 at center, west is positive)
  return new Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  )
}

const getProviderColor = (provider: string): string => {
  switch (provider) {
    case 'aws': return '#ff8800' // Orange
    case 'gcp': return '#00aaff' // Cyan Blue
    case 'azure': return '#00ffff' // Cyan
    default: return '#00ff41' // Neon Green
  }
}


export default function ExchangeMarker({ exchange, isSelected }: ExchangeMarkerProps) {
  const meshRef = useRef<Mesh>(null)
  const pulseRef = useRef<Mesh>(null)
  const [justSelected, setJustSelected] = useState(false)
  const { setSelectedExchange, setHoveredExchange } = useLatencyStore()
  const positionVec = latLngToVector3(exchange.location.lat, exchange.location.lng)
  const position: [number, number, number] = [positionVec.x, positionVec.y, positionVec.z]
  const color = getProviderColor(exchange.provider)

  // Trigger highlight effect when selected
  useEffect(() => {
    if (isSelected) {
      setJustSelected(true)
      const timer = setTimeout(() => {
        setJustSelected(false)
      }, 2000) // Highlight for 2 seconds after selection
      return () => clearTimeout(timer)
    } else {
      setJustSelected(false)
    }
  }, [isSelected])

  const handleClick = (e: any) => {
    e.stopPropagation()
    setSelectedExchange(isSelected ? null : exchange.id)
  }

  const isHovered = useLatencyStore((state) => state.hoveredExchange === exchange.id)
  const isHighlighted = isSelected || isHovered

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01
      if (isHighlighted) {
        meshRef.current.scale.lerp(new Vector3(1.8, 1.8, 1.8), 0.1)
      } else {
        meshRef.current.scale.lerp(new Vector3(1, 1, 1), 0.1)
      }
    }

    // Pulse effect animation with hacker theme
    if (pulseRef.current) {
      if (isHighlighted || justSelected) {
        const scale = justSelected ? 2.0 + Math.sin(state.clock.elapsedTime * 4) * 0.3 : 1.8
        pulseRef.current.scale.setScalar(scale)
        const opacity = justSelected ? 0.7 + Math.sin(state.clock.elapsedTime * 4) * 0.3 : 0.5
        if (pulseRef.current.material) {
          ;(pulseRef.current.material as any).opacity = opacity
        }
      } else {
        pulseRef.current.scale.lerp(new Vector3(1, 1, 1), 0.1)
        if (pulseRef.current.material) {
          ;(pulseRef.current.material as any).opacity = 0
        }
      }
    }
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHoveredExchange(exchange.id)
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          if (!isSelected) {
            setHoveredExchange(null)
          }
        }}
        onClick={handleClick}
      >
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHighlighted ? 1.5 : 0.6}
        />
      </mesh>
      
      {/* Pulse effect with enhanced hacker glow */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0}
          emissive={color}
          emissiveIntensity={1.5}
        />
      </mesh>
    </group>
  )
}



