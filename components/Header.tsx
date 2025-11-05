'use client'

export default function Header() {
  return (
    <header className="w-full h-12 flex-shrink-0 border-b-2 border-[#00ff41]/30 bg-black/80 backdrop-blur-sm relative z-50 shadow-[0_4px_20px_rgba(0,255,65,0.3)]">
      <div className="w-full h-full flex items-center justify-center px-4">
        <div className="relative">
          {/* Animated background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#00ff41]/20 via-[#00ff88]/20 to-[#00ff41]/20 blur-xl rounded-lg animate-pulse"></div>
          
          {/* Main header container */}
          <div className="relative glass-card px-6 py-2.5 rounded-sm border-2 border-[#00ff41] shadow-[0_0_20px_rgba(0,255,65,0.5),0_0_40px_rgba(0,255,65,0.3),inset_0_0_20px_rgba(0,255,65,0.1)]">
            <h1 
              className="text-sm font-bold text-[#00ff41] tracking-widest uppercase glitch-effect whitespace-nowrap" 
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                textShadow: '0 0 10px #00ff41, 0 0 20px #00ff41, 0 0 30px #00ff41, 0 0 40px #00ff41, 0 0 50px #00ff88',
                letterSpacing: '4px',
                fontSize: '14px'
              }}
            >
              {'>_'} Latency Topology Visualizer
            </h1>
            
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00ff41]"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#00ff41]"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#00ff41]"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00ff41]"></div>
          </div>
        </div>
      </div>
    </header>
  )
}

