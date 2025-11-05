'use client'

import { useState, useEffect } from 'react'
import WorldMap3D from '@/components/WorldMap3D'
import ControlPanel from '@/components/ControlPanel'
import FilterPanel from '@/components/FilterPanel'
import LegendPanel from '@/components/LegendPanel'
import HistoricalChart from '@/components/HistoricalChart'
import PerformanceDashboard from '@/components/PerformanceDashboard'
import ExportButton from '@/components/ExportButton'
import LocationDisplay from '@/components/LocationDisplay'
import Header from '@/components/Header'
import ErrorBoundary from '@/components/ErrorBoundary'
import { useLatencyStore } from '@/store/latencyStore'
import { ThemeProvider } from '@/components/ThemeProvider'

export default function Home() {
  const [isMobile, setIsMobile] = useState(false)
  const { fetchRealTimeLatency, isInitialized } = useLatencyStore()

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (!isInitialized) {
      // Initial fetch
      fetchRealTimeLatency().catch((error) => {
        if (process.env.NODE_ENV === 'development') {
          console.error('Error in initial latency fetch:', error)
        }
      })
      
      // Set up interval for periodic updates
      const interval = setInterval(() => {
        fetchRealTimeLatency().catch((error) => {
          if (process.env.NODE_ENV === 'development') {
            console.error('Error in periodic latency fetch:', error)
          }
        })
      }, 8000) // Update every 8 seconds
      
      return () => clearInterval(interval)
    }
  }, [isInitialized, fetchRealTimeLatency])

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <div className="w-full h-screen overflow-hidden relative bg-black flex flex-col">
        {/* Scanline overlay */}
        <div className="absolute inset-0 pointer-events-none z-[10000] opacity-30">
          <div className="h-full w-full" style={{
            background: 'repeating-linear-gradient(0deg, rgba(0, 255, 65, 0.03) 0px, transparent 1px, transparent 2px, rgba(0, 255, 65, 0.03) 3px)',
            animation: 'scanline 8s linear infinite'
          }}></div>
        </div>

        {/* Header/Navbar */}
        <Header />

        {/* Main Layout Container */}
        <div className="w-full flex-1 overflow-hidden pb-2 pt-2.5 px-2 lg:px-3 relative z-10 min-h-0 flex flex-col">
          <div className="w-full flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-3 gap-2.5 lg:gap-3 min-h-0">
            {/* Left Column - 3D Globe with Location and Historical Chart */}
            <div className="w-full h-full order-1 flex flex-col gap-2.5 min-h-0">
              {/* 3D Map */}
              <div className="flex-1 w-full relative rounded-sm overflow-hidden min-h-0 border-2 border-[#00ff41]/30">
                <WorldMap3D />
              </div>
              
              {/* Historical Chart - Below Location */}
              <div className="flex-shrink-0">
                <HistoricalChart />
              </div>
            </div>

            {/* Middle Column - Exchanges and Performance */}
            <div className="w-full h-full order-2 overflow-hidden flex flex-col gap-2.5 lg:gap-3 min-h-0">
              <div className="flex-1 flex flex-col min-h-0 rounded-sm border-2 border-[#00ff41]/30 overflow-hidden">
                <ControlPanel />
              </div>
              <div className="flex-1 flex flex-col min-h-0 rounded-sm border-2 border-[#00ff41]/30 overflow-hidden">
                <PerformanceDashboard />
              </div>
            </div>

            {/* Right Column - Filters, Legend, and Export */}
            <div className="w-full h-full order-3 overflow-hidden flex flex-col gap-2.5 lg:gap-3 min-h-0">
              <div className="flex-1 flex flex-col min-h-0 rounded-sm border-2 border-[#00ff41]/30 overflow-hidden">
                <FilterPanel />
              </div>
              <div className="flex-1 flex flex-col min-h-0 rounded-sm border-2 border-[#00ff41]/30 overflow-hidden">
                <LegendPanel />
              </div>
              <div className="flex-shrink-0 rounded-sm border-2 border-[#00ff41]/30 overflow-hidden">
                <ExportButton />
              </div>
            </div>
          </div>
        </div>
      </div>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
