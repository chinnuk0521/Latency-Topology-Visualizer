'use client'

import { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useLatencyStore } from '@/store/latencyStore'
import { format, subHours, subDays } from 'date-fns'

export default function HistoricalChart() {
  const {
    historicalData,
    exchanges,
    cloudRegions,
    selectedExchange,
    timeRange,
    setTimeRange,
    isInitialized,
  } = useLatencyStore()

  const chartData = useMemo(() => {
    if (!selectedExchange) return []

    const now = Date.now()
    let startTime = now
    
    switch (timeRange) {
      case '1h':
        startTime = subHours(now, 1).getTime()
        break
      case '24h':
        startTime = subHours(now, 24).getTime()
        break
      case '7d':
        startTime = subDays(now, 7).getTime()
        break
      case '30d':
        startTime = subDays(now, 30).getTime()
        break
    }

    const data: any[] = []
    const regionDataMap: Record<string, any[]> = {}

    cloudRegions.forEach(region => {
      const key = `${selectedExchange}-${region.id}`
      const history = historicalData[key] || []
      
      const filtered = history.filter(point => point.timestamp >= startTime)
      if (filtered.length > 0) {
        regionDataMap[region.id] = filtered
      }
    })

    const bucketSize = timeRange === '1h' ? 60000 : timeRange === '24h' ? 3600000 : 86400000
    const buckets: Record<number, Record<string, number[]>> = {}

    Object.entries(regionDataMap).forEach(([regionId, points]) => {
      points.forEach(point => {
        const bucket = Math.floor(point.timestamp / bucketSize) * bucketSize
        if (!buckets[bucket]) buckets[bucket] = {}
        if (!buckets[bucket][regionId]) buckets[bucket][regionId] = []
        buckets[bucket][regionId].push(point.latency)
      })
    })

    Object.keys(buckets).sort().forEach(bucketKey => {
      const bucket = parseInt(bucketKey)
      const entry: any = {
        time: format(new Date(bucket), timeRange === '1h' ? 'HH:mm' : 'MM/dd HH:mm'),
      }
      
      Object.entries(buckets[bucket]).forEach(([regionId, latencies]) => {
        const region = cloudRegions.find(r => r.id === regionId)
        if (region) {
          const avg = latencies.reduce((a, b) => a + b, 0) / latencies.length
          entry[region.name] = Math.round(avg * 10) / 10
        }
      })
      
      data.push(entry)
    })

    return data
  }, [historicalData, selectedExchange, cloudRegions, timeRange])

  const stats = useMemo(() => {
    if (chartData.length === 0) return null
    
    const allValues: number[] = []
    chartData.forEach(entry => {
      Object.values(entry).forEach(value => {
        if (typeof value === 'number') {
          allValues.push(value)
        }
      })
    })
    
    if (allValues.length === 0) return null
    
    return {
      min: Math.min(...allValues),
      max: Math.max(...allValues),
      avg: allValues.reduce((a, b) => a + b, 0) / allValues.length,
    }
  }, [chartData])

  const selectedExchangeName = exchanges.find(e => e.id === selectedExchange)?.name

  const chartColors = [
    '#00ff41', // neon green
    '#00ffff', // cyan
    '#00ff88', // light green
    '#ffaa00', // amber
    '#ff4444', // red
  ]

  return (
    <div className="w-full pointer-events-auto">
      <div className="glass-panel p-2 w-full">
        <div className="panel-header mb-1">
          <h2 className="panel-title text-[10px]">Historical Latency</h2>
        </div>

        {!isInitialized ? (
          <div className="flex items-center justify-center py-8">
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
        ) : !selectedExchange ? (
          <div className="text-center py-3 text-[#00ff88]/50 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {'>_'} Select an exchange on the map
          </div>
        ) : (
          <>
            {/* Exchange Name and Time Range - Compact Row */}
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <p className="text-[#00ff41] text-[9px] flex-1 truncate" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {'>_'} <span className="font-semibold">{selectedExchangeName}</span>
              </p>
              <select
                id="time-range-select"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="px-1.5 py-0.5 glass-card rounded-sm text-[9px] text-[#00ff41] bg-black/50 border border-[#00ff41]/30 focus:outline-none focus:ring-1 focus:ring-[#00ff41]/50 transition-all duration-200 flex-shrink-0"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                aria-label="Select time range"
              >
                <option value="1h">1h</option>
                <option value="24h">24h</option>
                <option value="7d">7d</option>
                <option value="30d">30d</option>
              </select>
            </div>

            {/* Stats - Compact Grid */}
            {stats && (
              <div className="mb-1.5 grid grid-cols-3 gap-0.5">
                <div className="stat-card px-1 py-0.5 border border-[#00ff88]/50">
                  <div className="text-[#00ff88]/70 text-[8px] mb-0.5 uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Min</div>
                  <div className="text-[#00ff88] text-[10px] font-bold" style={{ fontFamily: "'JetBrains Mono', monospace", textShadow: '0 0 8px rgba(0, 255, 136, 0.6)' }}>{Math.round(stats.min)}ms</div>
                </div>
                <div className="stat-card px-1 py-0.5 border border-[#ff4444]/50">
                  <div className="text-[#00ff88]/70 text-[8px] mb-0.5 uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Max</div>
                  <div className="text-[#ff4444] text-[10px] font-bold" style={{ fontFamily: "'JetBrains Mono', monospace", textShadow: '0 0 8px rgba(255, 68, 68, 0.6)' }}>{Math.round(stats.max)}ms</div>
                </div>
                <div className="stat-card px-1 py-0.5 border border-[#00ff41]/50">
                  <div className="text-[#00ff88]/70 text-[8px] mb-0.5 uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Avg</div>
                  <div className="text-[#00ff41] text-[10px] font-bold" style={{ fontFamily: "'JetBrains Mono', monospace", textShadow: '0 0 8px rgba(0, 255, 65, 0.6)' }}>{Math.round(stats.avg)}ms</div>
                </div>
              </div>
            )}

            {/* Chart - Reduced Height */}
            {chartData.length > 0 ? (
              <div className="h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
                    <CartesianGrid strokeDasharray="2 2" stroke="#00ff41" opacity={0.1} />
                    <XAxis 
                      dataKey="time" 
                      stroke="#00ff41"
                      fontSize={8}
                      tick={{ fill: '#00ff88' }}
                      height={20}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    />
                    <YAxis 
                      stroke="#00ff41"
                      fontSize={8}
                      tick={{ fill: '#00ff88' }}
                      width={30}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgba(0, 0, 0, 0.95)',
                        border: '1px solid rgba(0, 255, 65, 0.5)',
                        borderRadius: '4px',
                        color: '#00ff41',
                        boxShadow: '0 0 20px rgba(0, 255, 65, 0.5)',
                        fontSize: '9px',
                        padding: '4px 6px',
                        fontFamily: "'JetBrains Mono', monospace"
                      }}
                    />
                    <Legend 
                      wrapperStyle={{ fontSize: '8px', color: '#00ff88', paddingTop: '4px', fontFamily: "'JetBrains Mono', monospace" }}
                      iconType="line"
                      iconSize={8}
                    />
                    {cloudRegions.slice(0, 5).map((region, index) => (
                      <Line
                        key={region.id}
                        type="monotone"
                        dataKey={region.name}
                        stroke={chartColors[index % chartColors.length]}
                        strokeWidth={1.5}
                        dot={false}
                        activeDot={{ r: 2 }}
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-24 flex items-center justify-center text-[#00ff88]/50 text-[9px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {'>_'} No historical data
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
