'use client'

import { useMemo } from 'react'
import { useLatencyStore } from '@/store/latencyStore'

const getProviderColor = (provider: string): string => {
  switch (provider) {
    case 'aws': return '#ff8800'
    case 'gcp': return '#00aaff'
    case 'azure': return '#00ffff'
    default: return '#00ff41'
  }
}

export default function LocationDisplay() {
  const { selectedExchange, selectedRegion, hoveredExchange, hoveredRegion, exchanges, cloudRegions } = useLatencyStore()

  // Show selected first, then hovered
  const displayExchange = useMemo(() => {
    if (selectedExchange) {
      return exchanges.find(e => e.id === selectedExchange)
    }
    if (hoveredExchange) {
      return exchanges.find(e => e.id === hoveredExchange)
    }
    return null
  }, [selectedExchange, hoveredExchange, exchanges])

  const displayRegion = useMemo(() => {
    if (selectedRegion) {
      return cloudRegions.find(r => r.id === selectedRegion)
    }
    if (hoveredRegion) {
      return cloudRegions.find(r => r.id === hoveredRegion)
    }
    return null
  }, [selectedRegion, hoveredRegion, cloudRegions])

  const isSelected = Boolean(selectedExchange || selectedRegion)
  const isHovered = Boolean(hoveredExchange || hoveredRegion) && !isSelected

  if (!displayExchange && !displayRegion) {
    return null
  }

  const displayData = displayExchange || displayRegion
  const color = displayData ? getProviderColor(displayData.provider) : '#00ff41'

  return (
    <div className="absolute bottom-3 left-3 z-50 pointer-events-none">
      <div 
        className="glass-panel px-3 py-2.5 rounded-sm border-2 border-[#00ff41]/30 backdrop-blur-sm"
        style={{
          background: 'rgba(0, 0, 0, 0.85)',
          boxShadow: `0 0 20px ${color}40, 0 0 40px ${color}20, inset 0 0 10px ${color}10`,
          borderColor: isSelected ? `${color}80` : `${color}40`,
          transition: 'all 0.3s ease',
        }}
      >
        {displayExchange && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 10px ${color}, 0 0 20px ${color}80`,
                }}
              />
              <h3 className="text-[#00ff41] text-[11px] font-semibold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {displayExchange.name}
              </h3>
              {isSelected && (
                <span className="text-[#00ff41] text-[9px] px-1 py-0.5 rounded border border-[#00ff41]/50 bg-[#00ff41]/10" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  SELECTED
                </span>
              )}
              {isHovered && (
                <span className="text-[#00ff88] text-[9px] px-1 py-0.5 rounded border border-[#00ff88]/50 bg-[#00ff88]/10" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  HOVERED
                </span>
              )}
            </div>
            <p className="text-[#00ff88] text-[10px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {displayExchange.city}, {displayExchange.country}
            </p>
            <div className="space-y-0.5 pt-0.5">
              <p className="text-[#00ff88]/70 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {'>_'} {displayExchange.location.lat.toFixed(4)}°N, {displayExchange.location.lng > 0 ? displayExchange.location.lng.toFixed(4) + '°E' : Math.abs(displayExchange.location.lng).toFixed(4) + '°W'}
              </p>
              <p className="text-[#00ff88]/70 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {'>_'} {displayExchange.provider.toUpperCase()}
              </p>
            </div>
          </div>
        )}

        {displayRegion && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 10px ${color}, 0 0 20px ${color}80`,
                }}
              />
              <h3 className="text-[#00ff41] text-[11px] font-semibold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {displayRegion.name}
              </h3>
              {isSelected && (
                <span className="text-[#00ff41] text-[9px] px-1 py-0.5 rounded border border-[#00ff41]/50 bg-[#00ff41]/10" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  SELECTED
                </span>
              )}
              {isHovered && (
                <span className="text-[#00ff88] text-[9px] px-1 py-0.5 rounded border border-[#00ff88]/50 bg-[#00ff88]/10" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  HOVERED
                </span>
              )}
            </div>
            <div className="space-y-0.5 pt-0.5">
              <p className="text-[#00ff88]/70 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {'>_'} {displayRegion.code}
              </p>
              <p className="text-[#00ff88]/70 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {'>_'} {displayRegion.location.lat.toFixed(4)}°N, {displayRegion.location.lng > 0 ? displayRegion.location.lng.toFixed(4) + '°E' : Math.abs(displayRegion.location.lng).toFixed(4) + '°W'}
              </p>
              <p className="text-[#00ff88]/70 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {'>_'} {displayRegion.provider.toUpperCase()}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
