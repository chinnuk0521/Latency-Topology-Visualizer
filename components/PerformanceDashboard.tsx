'use client'

import { useMemo } from 'react'
import { useLatencyStore } from '@/store/latencyStore'

export default function PerformanceDashboard() {
  const { latencyData, exchanges, cloudRegions, isInitialized } = useLatencyStore()

  const stats = useMemo(() => {
    if (latencyData.length === 0) return null

    const latencies = latencyData.map(d => d.latency)
    const avg = latencies.reduce((a, b) => a + b, 0) / latencies.length
    const min = Math.min(...latencies)
    const max = Math.max(...latencies)
    
    const low = latencies.filter(l => l < 50).length
    const medium = latencies.filter(l => l >= 50 && l < 100).length
    const high = latencies.filter(l => l >= 100).length

    return { avg, min, max, low, medium, high, total: latencies.length }
  }, [latencyData])

  const providerStats = useMemo(() => {
    const stats: Record<string, { count: number; avg: number; total: number }> = {}
    
    latencyData.forEach(data => {
      const exchange = exchanges.find(e => e.id === data.exchangeId)
      const region = cloudRegions.find(r => r.id === data.regionId)
      
      if (exchange && region) {
        const key = exchange.provider === region.provider ? exchange.provider : 'cross-cloud'
        if (!stats[key]) stats[key] = { count: 0, avg: 0, total: 0 }
        stats[key].count++
        stats[key].total = (stats[key].total || 0) + data.latency
      }
    })

    Object.keys(stats).forEach(key => {
      stats[key].avg = stats[key].total / stats[key].count
    })

    return stats
  }, [latencyData, exchanges, cloudRegions])

  return (
    <div className="w-full pointer-events-auto h-full flex flex-col min-h-0">
      <div className="glass-panel p-2 w-full h-full flex flex-col overflow-hidden">
        <div className="panel-header mb-1 flex-shrink-0">
          <h2 className="panel-title text-[10px]">Performance</h2>
        </div>

        {!isInitialized ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 border-2 border-[#00ff41]/30 rounded-full"></div>
                <div 
                  className="absolute inset-0 border-2 border-transparent border-t-[#00ff41] rounded-full animate-spin"
                  style={{ animationDuration: '1s' }}
                ></div>
              </div>
              <p className="text-[#00ff41] text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {'>_'} LOADING...
              </p>
            </div>
          </div>
        ) : !stats ? (
          <div className="flex-1 flex items-center justify-center text-center text-[#00ff88]/50 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {'>_'} No data available
          </div>
        ) : (
          <div className="flex-1 overflow-hidden min-h-0 flex flex-col gap-1">
            {/* Overall Stats - Grid Layout */}
            <div className="flex-shrink-0">
              <h3 className="text-label mb-1 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Overall Stats</h3>
              <div className="grid grid-cols-3 gap-1">
                <div className="glass-card px-1 py-0.5 rounded-sm text-center border border-[#00ff41]/50">
                  <div className="text-[#00ff88]/70 text-[8px] mb-0.5 uppercase tracking-wide" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Avg</div>
                  <div className="text-[10px] font-bold text-[#00ff41]" style={{ fontFamily: "'JetBrains Mono', monospace", textShadow: '0 0 8px rgba(0, 255, 65, 0.6)' }}>{Math.round(stats.avg)}ms</div>
                </div>
                <div className="glass-card px-1 py-0.5 rounded-sm text-center border border-[#00ff88]/50">
                  <div className="text-[#00ff88]/70 text-[8px] mb-0.5 uppercase tracking-wide" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Min</div>
                  <div className="text-[10px] font-bold text-[#00ff88]" style={{ fontFamily: "'JetBrains Mono', monospace", textShadow: '0 0 8px rgba(0, 255, 136, 0.6)' }}>{Math.round(stats.min)}ms</div>
                </div>
                <div className="glass-card px-1 py-0.5 rounded-sm text-center border border-[#ff4444]/50">
                  <div className="text-[#00ff88]/70 text-[8px] mb-0.5 uppercase tracking-wide" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Max</div>
                  <div className="text-[10px] font-bold text-[#ff4444]" style={{ fontFamily: "'JetBrains Mono', monospace", textShadow: '0 0 8px rgba(255, 68, 68, 0.6)' }}>{Math.round(stats.max)}ms</div>
                </div>
              </div>
            </div>

            {/* Distribution - Grid Layout */}
            <div className="flex-shrink-0">
              <h3 className="text-label mb-1 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Distribution</h3>
              <div className="grid grid-cols-3 gap-1">
                <div className="glass-card px-1 py-0.5 rounded-sm text-center border border-[#00ff41]/50 bg-[#00ff41]/10">
                  <div className="text-[#00ff88]/70 text-[8px] mb-0.5 uppercase tracking-wide" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Low</div>
                  <div className="text-[10px] font-bold text-[#00ff41]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{stats.low}</div>
                  <div className="text-[8px] text-[#00ff88]/50 mt-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>&lt;50ms</div>
                </div>
                <div className="glass-card px-1 py-0.5 rounded-sm text-center border border-[#ffaa00]/50 bg-[#ffaa00]/10">
                  <div className="text-[#00ff88]/70 text-[8px] mb-0.5 uppercase tracking-wide" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Med</div>
                  <div className="text-[10px] font-bold text-[#ffaa00]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{stats.medium}</div>
                  <div className="text-[8px] text-[#00ff88]/50 mt-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>50-100ms</div>
                </div>
                <div className="glass-card px-1 py-0.5 rounded-sm text-center border border-[#ff4444]/50 bg-[#ff4444]/10">
                  <div className="text-[#00ff88]/70 text-[8px] mb-0.5 uppercase tracking-wide" style={{ fontFamily: "'JetBrains Mono', monospace" }}>High</div>
                  <div className="text-[10px] font-bold text-[#ff4444]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{stats.high}</div>
                  <div className="text-[8px] text-[#00ff88]/50 mt-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>&gt;100ms</div>
                </div>
              </div>
              <div className="glass-card px-1.5 py-0.5 rounded-sm mt-1 border border-[#00ff41]/30 bg-black/30">
                <div className="flex justify-between items-center">
                  <span className="text-[#00ff41] text-[9px] font-medium" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Total:</span>
                  <span className="text-[10px] font-bold text-[#00ff41]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{stats.total}</span>
                </div>
              </div>
            </div>

            {/* By Provider - Grid Layout */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <h3 className="text-label mb-1 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>By Provider</h3>
              <div className="grid grid-cols-2 gap-1 h-full">
                {Object.entries(providerStats).map(([provider, data]) => {
                  const providerColors: Record<string, { bg: string; border: string; text: string }> = {
                    aws: { bg: 'bg-orange-500/10', border: 'border-orange-500/50', text: 'text-orange-400' },
                    gcp: { bg: 'bg-blue-500/10', border: 'border-blue-500/50', text: 'text-blue-400' },
                    azure: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/50', text: 'text-cyan-400' },
                    'cross-cloud': { bg: 'bg-[#00ff41]/10', border: 'border-[#00ff41]/50', text: 'text-[#00ff41]' }
                  }
                  const colors = providerColors[provider] || { bg: 'bg-black/30', border: 'border-[#00ff41]/30', text: 'text-[#00ff41]' }
                  
                  return (
                    <div key={provider} className={`glass-card px-1 py-0.5 rounded-sm border ${colors.border} ${colors.bg} h-fit`}>
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-[#00ff41] text-[9px] font-semibold uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{provider.replace('-', ' ')}</span>
                        <span className={`text-[9px] font-medium ${colors.text}`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>{data.count}</span>
                      </div>
                      <div className="flex items-baseline gap-0.5">
                        <span className={`text-[10px] font-bold ${colors.text}`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>{Math.round(data.avg)}ms</span>
                        <span className="text-[8px] text-[#00ff88]/50" style={{ fontFamily: "'JetBrains Mono', monospace" }}>avg</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
