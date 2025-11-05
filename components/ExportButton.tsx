'use client'

import { useLatencyStore } from '@/store/latencyStore'

export default function ExportButton() {
  const { latencyData, historicalData, exchanges, cloudRegions, timeRange } = useLatencyStore()

  const exportData = () => {
    const exportObject = {
      timestamp: new Date().toISOString(),
      timeRange,
      exchanges: exchanges.map(e => ({
        id: e.id,
        name: e.name,
        location: e.location,
        provider: e.provider,
        city: e.city,
        country: e.country,
      })),
      cloudRegions: cloudRegions.map(r => ({
        id: r.id,
        provider: r.provider,
        name: r.name,
        location: r.location,
        code: r.code,
      })),
      currentLatency: latencyData.map(d => ({
        id: d.id,
        exchangeId: d.exchangeId,
        regionId: d.regionId,
        latency: d.latency,
        timestamp: new Date(d.timestamp).toISOString(),
      })),
      historicalData: Object.entries(historicalData).map(([key, points]) => ({
        pair: key,
        dataPoints: points.map(p => ({
          timestamp: new Date(p.timestamp).toISOString(),
          latency: p.latency,
        })),
      })),
    }

    const dataStr = JSON.stringify(exportObject, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `latency-report-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const exportCSV = () => {
    const headers = ['Exchange', 'Region', 'Latency (ms)', 'Timestamp']
    const rows = latencyData.map(d => {
      const exchange = exchanges.find(e => e.id === d.exchangeId)
      const region = cloudRegions.find(r => r.id === d.regionId)
      return [
        exchange?.name || d.exchangeId,
        region?.name || d.regionId,
        d.latency.toString(),
        new Date(d.timestamp).toISOString(),
      ]
    })

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const dataBlob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `latency-report-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="w-full pointer-events-auto h-full flex flex-col">
      <div className="glass-panel p-2.5 w-full flex flex-col">
        <div className="panel-header mb-1.5">
          <h3 className="panel-title text-[11px]">Export</h3>
        </div>
        <div className="flex flex-col sm:flex-row gap-1.5">
          <button
            onClick={exportData}
            className="btn-hacker-primary whitespace-nowrap text-[10px] py-1.5 px-2 flex-1"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {'>_'} EXPORT JSON
          </button>
          <button
            onClick={exportCSV}
            className="btn-hacker-secondary whitespace-nowrap text-[10px] py-1.5 px-2 flex-1"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {'>_'} EXPORT CSV
          </button>
        </div>
      </div>
    </div>
  )
}
