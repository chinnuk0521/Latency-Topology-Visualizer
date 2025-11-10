'use client'

import { useMemo } from 'react'
import { Vector3, CatmullRomCurve3, BufferGeometry, LineBasicMaterial, Line } from 'three'
import { Location } from '@/types'

interface LatencyConnectionProps {
  from: Location
  to: Location
  latency: number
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

const getLatencyColor = (latency: number): string => {
  if (latency < 50) return '#00ff41' // Neon Green
  if (latency < 100) return '#00ff88' // Light Green
  return '#ff4444' // Red
}

export default function LatencyConnection({ from, to, latency }: LatencyConnectionProps) {
  const fromPos = useMemo(() => latLngToVector3(from.lat, from.lng), [from.lat, from.lng])
  const toPos = useMemo(() => latLngToVector3(to.lat, to.lng), [to.lat, to.lng])
  
  const color = useMemo(() => getLatencyColor(latency), [latency])
  
  // Create a curved path for the connection
  const midPoint = useMemo(() => {
    const mid = new Vector3().addVectors(fromPos, toPos).multiplyScalar(0.5)
    const distance = fromPos.distanceTo(toPos)
    const height = distance * 0.3
    mid.normalize()
    mid.multiplyScalar(1.02 + height)
    return mid
  }, [fromPos, toPos])
  
  const points = useMemo(() => {
    const curve = new CatmullRomCurve3([fromPos, midPoint, toPos], false)
    return curve.getPoints(50)
  }, [fromPos, midPoint, toPos])
  
  const geometry = useMemo(() => {
    const geo = new BufferGeometry().setFromPoints(points)
    return geo
  }, [points])
  
  const material = useMemo(() => {
    const opacity = Math.max(0.3, 1 - latency / 200)
    return new LineBasicMaterial({
      color: color,
      transparent: true,
      opacity: opacity,
      linewidth: 2,
    })
  }, [color, latency])
  
  const line = useMemo(() => {
    return new Line(geometry, material)
  }, [geometry, material])
  
  // Use React Three Fiber's primitive to render Three.js Line object
  return (
    <primitive object={line} />
  )
}
