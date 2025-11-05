'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { useMemo, useState, useRef } from 'react'
import { useLatencyStore } from '@/store/latencyStore'
import Earth from './Earth' 
import ExchangeMarker from './ExchangeMarker'
import CloudRegionMarker from './CloudRegionMarker'
import LatencyConnection from './LatencyConnection'
import CameraController from './CameraController'
import LoadingSpinner from './LoadingSpinner'
import LocationDisplay from './LocationDisplay'
import { useTheme } from './ThemeProvider'

export default function WorldMap3D() {
  const { exchanges, cloudRegions, latencyData, filterProvider, filterLatencyRange, selectedExchange } = useLatencyStore()
  const { isDark } = useTheme()
  const [isHovered, setIsHovered] = useState(false)
  const controlsRef = useRef<any>(null)

  const filteredExchanges = useMemo(() => {
    return exchanges.filter(exchange => 
      filterProvider === 'all' || exchange.provider === filterProvider
    )
  }, [exchanges, filterProvider])

  const filteredRegions = useMemo(() => {
    return cloudRegions.filter(region => 
      filterProvider === 'all' || region.provider === filterProvider
    )
  }, [cloudRegions, filterProvider])

  const filteredLatency = useMemo(() => {
    return latencyData.filter(data => {
      const latency = data.latency
      return latency >= filterLatencyRange.min && latency <= filterLatencyRange.max
    })
  }, [latencyData, filterLatencyRange])

  return (
    <div 
      className="w-full h-full bg-black relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Location Display - Bottom Left Overlay */}
      <LocationDisplay />
      
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Lighting optimized for world map visibility */}
        <ambientLight intensity={0.6} color="#ffffff" />
        <pointLight position={[10, 10, 10]} intensity={1.0} color="#ffffff" />
        <pointLight position={[-10, 10, -10]} intensity={0.8} color="#ffffff" />
        <directionalLight position={[5, 5, 5]} intensity={0.6} color="#ffffff" />
        {/* Hacker-themed accent lights */}
        <pointLight position={[0, 0, 10]} intensity={0.3} color="#00ff41" />
        
        {/* Stars with neon green tint */}
        <Stars 
          radius={300} 
          depth={50} 
          count={5000} 
          factor={4} 
          fade 
          speed={1}
          saturation={0}
        />
        
        <Earth isHovered={isHovered} />
        
        {/* Camera Controller for smooth animations */}
        <CameraController controlsRef={controlsRef} />
        
        {filteredExchanges.map(exchange => (
          <ExchangeMarker
            key={exchange.id}
            exchange={exchange}
            isSelected={selectedExchange === exchange.id}
          />
        ))}
        
        {filteredRegions.map(region => (
          <CloudRegionMarker
            key={region.id}
            region={region}
          />
        ))}
        
        {filteredLatency.map(data => {
          const exchange = exchanges.find(e => e.id === data.exchangeId)
          const region = cloudRegions.find(r => r.id === data.regionId)
          if (!exchange || !region) return null
          
          return (
            <LatencyConnection
              key={data.id}
              from={exchange.location}
              to={region.location}
              latency={data.latency}
            />
          )
        })}
        
        <OrbitControls
          ref={controlsRef}
          enableDamping={true}
          dampingFactor={0.05}
          minDistance={1.8}
          maxDistance={10}
          minPolarAngle={0}
          maxPolarAngle={Math.PI}
          autoRotate={false}
          rotateSpeed={1.0}
          enablePan={true}
          enableZoom={true}
          zoomSpeed={0.8}
          mouseButtons={{
            LEFT: 0, // Rotate
            MIDDLE: 1, // Pan
            RIGHT: 2, // Zoom
          }}
          touches={{
            ONE: 0, // Rotate
            TWO: 2, // Zoom
          }}
        />
      </Canvas>
    </div>
  )
}
