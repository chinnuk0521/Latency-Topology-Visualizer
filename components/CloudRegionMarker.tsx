'use client'

import { useRef } from 'react'
import { Mesh, Vector3 } from 'three'
import { CloudRegion } from '@/types'
import { useLatencyStore } from '@/store/latencyStore'

interface CloudRegionMarkerProps {
  region: CloudRegion
}

const latLngToVector3 = (lat: number, lng: number, radius: number = 1.01): Vector3 => {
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


export default function CloudRegionMarker({ region }: CloudRegionMarkerProps) {
  const meshRef = useRef<Mesh>(null)
  const { selectedRegion, setSelectedRegion, setHoveredRegion } = useLatencyStore()
  const positionVec = latLngToVector3(region.location.lat, region.location.lng)
  const position: [number, number, number] = [positionVec.x, positionVec.y, positionVec.z]
  const color = getProviderColor(region.provider)
  const isSelected = selectedRegion === region.id
  const isHovered = useLatencyStore((state) => state.hoveredRegion === region.id)
  const isHighlighted = isSelected || isHovered

  const handleClick = (e: any) => {
    e.stopPropagation()
    setSelectedRegion(isSelected ? null : region.id)
  }

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHoveredRegion(region.id)
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          if (!isSelected) {
            setHoveredRegion(null)
          }
        }}
        onClick={handleClick}
      >
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHighlighted ? 1.5 : 0.6}
          transparent
          opacity={isHighlighted ? 1 : 0.7}
        />
      </mesh>
    </group>
  )
}
