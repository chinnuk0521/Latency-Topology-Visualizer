'use client'

import { useState, useMemo, useCallback } from 'react'
import { useLatencyStore } from '@/store/latencyStore'

export default function ControlPanel() {
  const [searchQuery, setSearchQuery] = useState('')
  const {
    exchanges,
    setSelectedExchange,
    selectedExchange,
    isInitialized,
  } = useLatencyStore()

  const filteredExchanges = useMemo(() => {
    if (!searchQuery) return exchanges
    const query = searchQuery.toLowerCase()
    return exchanges.filter(exchange =>
      exchange.name.toLowerCase().includes(query) ||
      exchange.city.toLowerCase().includes(query) ||
      exchange.country.toLowerCase().includes(query)
    )
  }, [exchanges, searchQuery])

  const handleExchangeClick = useCallback((exchangeId: string) => {
    setSelectedExchange(selectedExchange === exchangeId ? null : exchangeId)
  }, [selectedExchange, setSelectedExchange])

  const providerColors: Record<string, string> = {
    aws: 'from-orange-500 to-orange-400',
    gcp: 'from-blue-500 to-blue-400',
    azure: 'from-cyan-500 to-cyan-400'
  }

  return (
    <div className="w-full pointer-events-auto h-full flex flex-col min-h-0">
      <div className="glass-panel p-2 w-full h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="panel-header mb-1 flex-shrink-0">
          <h2 className="panel-title text-[10px]">Exchanges</h2>
          <div className="glass-card px-1 py-0.5 rounded text-[9px] font-semibold text-[#00ff41] bg-[#00ff41]/10 border border-[#00ff41]/50">
            {filteredExchanges.length}
          </div>
        </div>

        {/* Search */}
        <div className="mb-1 flex-shrink-0">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder=">_ Search..."
              className="w-full px-1.5 py-0.5 pl-6 glass-card rounded-sm text-[9px] text-[#00ff41] placeholder-[#00ff88]/50 bg-black/50 focus:outline-none focus:ring-2 focus:ring-[#00ff41]/50 transition-all duration-200 border border-[#00ff41]/30"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            />
            <div className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[#00ff41] text-[10px] pointer-events-none" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {'>_'}
            </div>
          </div>
        </div>

        {/* Exchange List */}
        <div 
          className="flex-1 overflow-y-auto custom-scrollbar min-h-0"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pr-1">
            {!isInitialized ? (
              <div className="col-span-full flex items-center justify-center py-8">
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
            ) : filteredExchanges.length === 0 ? (
              <div className="col-span-full text-center py-2 text-[#00ff88]/50 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {'>_'} No exchanges found
              </div>
            ) : (
              filteredExchanges.map(exchange => (
                <button
                  key={exchange.id}
                  onClick={() => handleExchangeClick(exchange.id)}
                  className={`group relative px-1.5 py-0.5 rounded-sm text-[9px] font-medium transition-all duration-200 text-left h-fit ${
                    selectedExchange === exchange.id
                      ? `bg-gradient-to-r ${providerColors[exchange.provider]} text-black shadow-lg scale-[1.02] border border-[#00ff41]`
                      : 'glass-card text-[#00ff41] hover:bg-[#00ff41]/10 hover:scale-[1.01] hover:shadow-md hover:border-[#00ff41]/50'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  <div className="flex items-start justify-between gap-0.5">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-0.5 mb-0.5">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${providerColors[exchange.provider]} shadow-md flex-shrink-0`}></div>
                        <div className={`font-semibold truncate text-[9px] ${selectedExchange === exchange.id ? 'text-black' : 'text-[#00ff41]'}`}>
                          {exchange.name}
                        </div>
                      </div>
                      <div className={`text-[8px] truncate ${selectedExchange === exchange.id ? 'text-black/80' : 'text-[#00ff88]/70'}`}>
                        {exchange.city}, {exchange.country}
                      </div>
                    </div>
                    {selectedExchange === exchange.id && (
                      <div className="text-[9px] font-semibold text-black flex-shrink-0">
                        {'>'}
                      </div>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
