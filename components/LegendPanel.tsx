'use client'

export default function LegendPanel() {
  return (
    <div className="w-full pointer-events-auto h-full flex flex-col min-h-0">
      <div className="glass-panel p-2.5 w-full h-full flex flex-col overflow-hidden">
        <div className="panel-header mb-1.5 flex-shrink-0">
          <h3 className="panel-title text-[11px]">Legend</h3>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 space-y-2">
          {/* Providers */}
          <div>
            <p className="text-label mb-1.5 text-[10px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Cloud Providers</p>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { name: 'AWS', color: 'from-orange-500 to-orange-400', borderColor: 'border-orange-500/50' },
                { name: 'GCP', color: 'from-blue-500 to-blue-400', borderColor: 'border-blue-500/50' },
                { name: 'AZR', color: 'from-cyan-500 to-cyan-400', borderColor: 'border-cyan-500/50' },
              ].map((provider) => (
                <div
                  key={provider.name}
                  className={`glass-card px-1.5 py-1.5 rounded-sm border ${provider.borderColor} hover:scale-105 transition-all cursor-default flex flex-col items-center gap-0.5`}
                >
                  <div className={`w-2.5 h-2.5 bg-gradient-to-r ${provider.color} rounded shadow-md`}></div>
                  <span className="text-[#00ff41] text-[10px] font-medium uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{provider.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Latency Colors */}
          <div className="border-t border-[#00ff41]/30 pt-2">
            <p className="text-label mb-1.5 text-[10px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Latency</p>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: '<50ms', sublabel: 'LOW', color: 'from-[#00ff41] to-[#00ff88]', borderColor: 'border-[#00ff41]/50' },
                { label: '50-100ms', sublabel: 'MED', color: 'from-[#ffaa00] to-[#ff8800]', borderColor: 'border-[#ffaa00]/50' },
                { label: '>100ms', sublabel: 'HIGH', color: 'from-[#ff4444] to-[#ff0000]', borderColor: 'border-[#ff4444]/50' },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`glass-card px-1.5 py-1.5 rounded-sm border ${item.borderColor} hover:scale-105 transition-all cursor-default flex flex-col items-center gap-0.5`}
                >
                  <div className={`w-2.5 h-2.5 bg-gradient-to-r ${item.color} rounded shadow-md`}></div>
                  <div className="text-center">
                    <span className="text-[#00ff41] text-[10px] font-medium block uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{item.label}</span>
                    <span className="text-[#00ff88]/70 text-[9px] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>({item.sublabel})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
