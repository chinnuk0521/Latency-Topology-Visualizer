'use client'

import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import { useLatencyStore } from '@/store/latencyStore'

// Easing function for smooth animation (ease-in-out-cubic)
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// Convert lat/lng to spherical coordinates for camera
function latLngToSpherical(lat: number, lng: number): { phi: number; theta: number } {
  const phi = (90 - lat) * (Math.PI / 180) // Polar angle (0 to PI)
  const theta = (lng + 180) * (Math.PI / 180) // Azimuthal angle (0 to 2PI)
  return { phi, theta }
}

interface CameraControllerProps {
  controlsRef: React.RefObject<any>
}

export default function CameraController({ controlsRef }: CameraControllerProps) {
  const { selectedExchange, exchanges } = useLatencyStore()
  const { camera } = useThree()
  
  const animationRef = useRef<{
    isAnimating: boolean
    startTime: number
    duration: number
    startPosition: Vector3
    startTarget: Vector3
    targetPosition: Vector3
    targetTarget: Vector3
    startDistance: number
    targetDistance: number
  } | null>(null)

  const previousExchangeRef = useRef<string | null>(null)

  useEffect(() => {
    // Wait for controls to be ready
    if (!controlsRef.current) {
      return
    }

    if (!selectedExchange) {
      // If no exchange selected, re-enable controls
      if (controlsRef.current) {
        controlsRef.current.enabled = true
      }
      previousExchangeRef.current = null
      return
    }
    
    const exchange = exchanges.find(e => e.id === selectedExchange)
    if (!exchange) {
      return
    }

    // If same exchange is selected and we're already animating, don't restart
    if (previousExchangeRef.current === selectedExchange && animationRef.current?.isAnimating) {
      return
    }

    previousExchangeRef.current = selectedExchange

    // Get current camera state
    const controls = controlsRef.current
    const currentTarget = controls.target.clone()
    const currentPosition = camera.position.clone()

    // Calculate target spherical coordinates
    const { phi, theta } = latLngToSpherical(exchange.location.lat, exchange.location.lng)
    
    // Convert to 3D position on sphere (where the marker is)
    const radius = 1.02 // Slightly above the globe surface
    // Use same conversion as markers for consistency (matching texture orientation)
    const targetPoint = new Vector3(
      -radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    )

    // Calculate optimal camera distance (zoom level)
    // Distance should be close enough to see the marker but show connections
    // Zoom in closer for better view of the selected location
    const optimalDistance = 2.8

    // Calculate camera position - position camera to look at the target point
    // Move camera away from the target point along the direction from center to target
    const directionFromCenter = targetPoint.clone().normalize()
    
    // Position camera at optimal distance from target, looking at it
    // Move camera back along the direction from center to target
    const cameraDistance = optimalDistance
    const targetCameraPosition = new Vector3()
      .copy(directionFromCenter)
      .multiplyScalar(cameraDistance + 1.0) // Add 1.0 to account for globe radius
    
    // Add slight offset for better viewing angle (slightly above and to the side)
    const up = new Vector3(0, 1, 0)
    const side = new Vector3().crossVectors(directionFromCenter, up).normalize()
    const upward = new Vector3().crossVectors(side, directionFromCenter).normalize()
    
    // Add viewing offset for better angle
    targetCameraPosition.addScaledVector(upward, 0.3)
    targetCameraPosition.addScaledVector(side, 0.15)

    // Start new animation
    animationRef.current = {
      isAnimating: true,
      startTime: Date.now(),
      duration: 2000, // 2 seconds for smoother animation
      startPosition: currentPosition.clone(),
      startTarget: currentTarget.clone(),
      targetPosition: targetCameraPosition,
      targetTarget: targetPoint,
      startDistance: currentPosition.distanceTo(currentTarget),
      targetDistance: optimalDistance,
    }

    // Disable controls temporarily during animation
    controls.enabled = false
  }, [selectedExchange, exchanges, camera, controlsRef])

  useFrame(() => {
    if (!animationRef.current || !controlsRef.current) return

    const controls = controlsRef.current
    const animation = animationRef.current

    if (!animation.isAnimating) return

    const elapsed = Date.now() - animation.startTime
    const progress = Math.min(elapsed / animation.duration, 1)
    const easedProgress = easeInOutCubic(progress)

    // Interpolate camera position
    const newPosition = new Vector3().lerpVectors(
      animation.startPosition,
      animation.targetPosition,
      easedProgress
    )
    camera.position.copy(newPosition)

    // Interpolate controls target
    const newTarget = new Vector3().lerpVectors(
      animation.startTarget,
      animation.targetTarget,
      easedProgress
    )
    controls.target.copy(newTarget)

    // Update controls
    controls.update()

    // Check if animation is complete
    if (progress >= 1) {
      animation.isAnimating = false
      controls.enabled = true
      
      // Animation complete - highlight effect handled by ExchangeMarker
    }
  })

  return null
}

