'use client'

import { useLatencyStore } from '@/store/latencyStore'

export default function FilterPanel() {
  const {
    filterProvider,
    filterLatencyRange,
    setFilterProvider,
    setFilterLatencyRange,
  } = useLatencyStore()

  const providers = [
    { id: 'all', label: 'ALL', color: 'from-[#00ff41] to-[#00ff88]', borderColor: 'border-[#00ff41]/50' },
    { id: 'aws', label: 'AWS', color: 'from-orange-500 to-orange-400', borderColor: 'border-orange-500/50' },
    { id: 'gcp', label: 'GCP', color: 'from-blue-500 to-blue-400', borderColor: 'border-blue-500/50' },
    { id: 'azure', label: 'AZR', color: 'from-cyan-500 to-cyan-400', borderColor: 'border-cyan-500/50' },
  ]

  return (
    <div className="w-full pointer-events-auto h-full flex flex-col min-h-0">
      <div className="glass-panel p-2.5 w-full h-full flex flex-col overflow-hidden">
        <div className="panel-header mb-1.5 flex-shrink-0">
          <h3 className="panel-title text-[11px]">Filters</h3>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 space-y-2">
          {/* Cloud Provider Filter */}
          <div>
            <label className="text-label mb-1.5 block text-[10px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Cloud Provider</label>
            <div className="grid grid-cols-4 gap-1.5">
              {providers.map((provider) => (
                <button
                  key={provider.id}
                  onClick={() => setFilterProvider(provider.id as any)}
                  className={`px-1.5 py-1 rounded-sm text-[10px] font-medium transition-all duration-200 uppercase ${
                    filterProvider === provider.id
                      ? `bg-gradient-to-r ${provider.color} text-black shadow-lg border ${provider.borderColor} scale-105`
                      : `glass-card text-[#00ff41] border border-[#00ff41]/30 hover:scale-105 hover:border-[#00ff41]/50`
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {provider.label}
                </button>
              ))}
            </div>
          </div>

          {/* Latency Range Filter */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-label text-[10px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Latency Range</label>
              <div className="glass-card px-2 py-0.5 rounded text-[10px] font-semibold text-[#00ff41] bg-[#00ff41]/10 border border-[#00ff41]/50">
                <span className="text-[#00ff88]">{filterLatencyRange.min}ms</span>
                <span className="mx-1 text-[#00ff41]/50">—</span>
                <span className="text-[#ff4444]">{filterLatencyRange.max}ms</span>
              </div>
            </div>
            <div className="glass-card rounded-sm p-1.5 space-y-1.5 border border-[#00ff41]/30">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label htmlFor="latency-min" className="text-body text-[10px] font-medium" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    Min
                  </label>
                  <span className="text-[10px] font-semibold text-[#00ff88] bg-[#00ff41]/10 px-1.5 py-0.5 rounded border border-[#00ff41]/30">
                    {filterLatencyRange.min}ms
                  </span>
                </div>
                <input
                  type="range"
                  id="latency-min"
                  min="0"
                  max="200"
                  value={filterLatencyRange.min}
                  onChange={(e) => setFilterLatencyRange({
                    ...filterLatencyRange,
                    min: parseInt(e.target.value)
                  })}
                  className="w-full h-1 bg-gradient-to-r from-[#00ff41] via-[#00ff88] to-slate-700 rounded-sm appearance-none cursor-pointer slider"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label htmlFor="latency-max" className="text-body text-[10px] font-medium" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    Max
                  </label>
                  <span className="text-[10px] font-semibold text-[#ff4444] bg-[#ff4444]/10 px-1.5 py-0.5 rounded border border-[#ff4444]/30">
                    {filterLatencyRange.max}ms
                  </span>
                </div>
                <input
                  type="range"
                  id="latency-max"
                  min="0"
                  max="200"
                  value={filterLatencyRange.max}
                  onChange={(e) => setFilterLatencyRange({
                    ...filterLatencyRange,
                    max: parseInt(e.target.value)
                  })}
                  className="w-full h-1 bg-gradient-to-r from-slate-700 via-[#00ff88] to-[#ff4444] rounded-sm appearance-none cursor-pointer slider"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
