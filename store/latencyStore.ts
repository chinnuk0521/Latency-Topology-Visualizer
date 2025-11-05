import { create } from 'zustand'
import { Exchange, CloudRegion, LatencyData, HistoricalDataPoint, LatencyApiResponse } from '@/types'

interface LatencyState {
  exchanges: Exchange[]
  cloudRegions: CloudRegion[]
  latencyData: LatencyData[]
  historicalData: Record<string, HistoricalDataPoint[]>
  selectedExchange: string | null
  selectedRegion: string | null
  hoveredExchange: string | null
  hoveredRegion: string | null
  filterProvider: 'all' | 'aws' | 'gcp' | 'azure'
  filterLatencyRange: { min: number; max: number }
  isInitialized: boolean
  timeRange: '1h' | '24h' | '7d' | '30d'
  setSelectedExchange: (id: string | null) => void
  setSelectedRegion: (id: string | null) => void
  setHoveredExchange: (id: string | null) => void
  setHoveredRegion: (id: string | null) => void
  setFilterProvider: (provider: 'all' | 'aws' | 'gcp' | 'azure') => void
  setFilterLatencyRange: (range: { min: number; max: number }) => void
  setTimeRange: (range: '1h' | '24h' | '7d' | '30d') => void
  fetchRealTimeLatency: () => Promise<void>
  updateHistoricalData: (pair: string, data: HistoricalDataPoint[]) => void
}

// Mock exchange data
const initialExchanges: Exchange[] = [
  { id: 'okx', name: 'OKX', location: { lat: 39.9042, lng: 116.4074 }, provider: 'aws', city: 'Beijing', country: 'China' },
  { id: 'deribit', name: 'Deribit', location: { lat: 52.3676, lng: 4.9041 }, provider: 'aws', city: 'Amsterdam', country: 'Netherlands' },
  { id: 'bybit', name: 'Bybit', location: { lat: 1.3521, lng: 103.8198 }, provider: 'gcp', city: 'Singapore', country: 'Singapore' },
  { id: 'binance', name: 'Binance', location: { lat: 1.3521, lng: 103.8198 }, provider: 'azure', city: 'Singapore', country: 'Singapore' },
  { id: 'coinbase', name: 'Coinbase', location: { lat: 37.7749, lng: -122.4194 }, provider: 'aws', city: 'San Francisco', country: 'USA' },
  { id: 'kraken', name: 'Kraken', location: { lat: 47.6062, lng: -122.3321 }, provider: 'gcp', city: 'Seattle', country: 'USA' },
  { id: 'ftx-legacy', name: 'FTX (Legacy)', location: { lat: 25.7617, lng: -80.1918 }, provider: 'aws', city: 'Miami', country: 'USA' },
  { id: 'huobi', name: 'Huobi', location: { lat: 39.9042, lng: 116.4074 }, provider: 'azure', city: 'Beijing', country: 'China' },
  { id: 'bitfinex', name: 'Bitfinex', location: { lat: 22.3193, lng: 114.1694 }, provider: 'aws', city: 'Hong Kong', country: 'Hong Kong' },
  { id: 'bitmex', name: 'BitMEX', location: { lat: -4.6796, lng: 55.4920 }, provider: 'gcp', city: 'Victoria', country: 'Seychelles' },
  { id: 'bitstamp', name: 'Bitstamp', location: { lat: 49.6116, lng: 6.1319 }, provider: 'aws', city: 'Luxembourg', country: 'Luxembourg' },
  { id: 'gemini', name: 'Gemini', location: { lat: 40.7128, lng: -74.0060 }, provider: 'gcp', city: 'New York', country: 'USA' },
  { id: 'kucoin', name: 'KuCoin', location: { lat: 1.3521, lng: 103.8198 }, provider: 'azure', city: 'Singapore', country: 'Singapore' },
  { id: 'poloniex', name: 'Poloniex', location: { lat: 39.1582, lng: -75.5244 }, provider: 'aws', city: 'Wilmington', country: 'USA' },
  { id: 'bittrex', name: 'Bittrex', location: { lat: 47.6062, lng: -122.3321 }, provider: 'gcp', city: 'Seattle', country: 'USA' },
  { id: 'gate-io', name: 'Gate.io', location: { lat: 19.3133, lng: -81.2546 }, provider: 'aws', city: 'George Town', country: 'Cayman Islands' },
  { id: 'crypto-com', name: 'Crypto.com', location: { lat: 1.3521, lng: 103.8198 }, provider: 'azure', city: 'Singapore', country: 'Singapore' },
  { id: 'upbit', name: 'Upbit', location: { lat: 37.5665, lng: 126.9780 }, provider: 'aws', city: 'Seoul', country: 'South Korea' },
  { id: 'bithumb', name: 'Bithumb', location: { lat: 37.5665, lng: 126.9780 }, provider: 'gcp', city: 'Seoul', country: 'South Korea' },
  { id: 'bitflyer', name: 'bitFlyer', location: { lat: 35.6762, lng: 139.6503 }, provider: 'aws', city: 'Tokyo', country: 'Japan' },
  { id: 'coincheck', name: 'Coincheck', location: { lat: 35.6762, lng: 139.6503 }, provider: 'azure', city: 'Tokyo', country: 'Japan' },
  { id: 'liquid', name: 'Liquid', location: { lat: 35.6762, lng: 139.6503 }, provider: 'gcp', city: 'Tokyo', country: 'Japan' },
  { id: 'zb-com', name: 'ZB.com', location: { lat: 1.3521, lng: 103.8198 }, provider: 'aws', city: 'Singapore', country: 'Singapore' },
  { id: 'hitbtc', name: 'HitBTC', location: { lat: 51.5074, lng: -0.1278 }, provider: 'azure', city: 'London', country: 'UK' },
  { id: 'probit', name: 'ProBit', location: { lat: 37.5665, lng: 126.9780 }, provider: 'gcp', city: 'Seoul', country: 'South Korea' },
  { id: 'mexc', name: 'MEXC', location: { lat: -4.6796, lng: 55.4920 }, provider: 'aws', city: 'Victoria', country: 'Seychelles' },
  { id: 'phemex', name: 'Phemex', location: { lat: 1.3521, lng: 103.8198 }, provider: 'azure', city: 'Singapore', country: 'Singapore' },
  { id: 'bitget', name: 'Bitget', location: { lat: 1.3521, lng: 103.8198 }, provider: 'gcp', city: 'Singapore', country: 'Singapore' },
  { id: 'whitebit', name: 'WhiteBIT', location: { lat: 50.4501, lng: 30.5234 }, provider: 'aws', city: 'Kyiv', country: 'Ukraine' },
  { id: 'stormgain', name: 'StormGain', location: { lat: 35.1264, lng: 33.4299 }, provider: 'azure', city: 'Limassol', country: 'Cyprus' },
]

// Mock cloud regions
const initialCloudRegions: CloudRegion[] = [
  { id: 'aws-us-east', provider: 'aws', name: 'AWS US East', location: { lat: 38.9072, lng: -77.0369 }, code: 'us-east-1' },
  { id: 'aws-us-west', provider: 'aws', name: 'AWS US West', location: { lat: 37.7749, lng: -122.4194 }, code: 'us-west-1' },
  { id: 'aws-eu-west', provider: 'aws', name: 'AWS EU West', location: { lat: 53.3498, lng: -6.2603 }, code: 'eu-west-1' },
  { id: 'aws-ap-southeast', provider: 'aws', name: 'AWS AP Southeast', location: { lat: 1.3521, lng: 103.8198 }, code: 'ap-southeast-1' },
  { id: 'gcp-us-central', provider: 'gcp', name: 'GCP US Central', location: { lat: 41.8781, lng: -87.6298 }, code: 'us-central1' },
  { id: 'gcp-europe-west', provider: 'gcp', name: 'GCP Europe West', location: { lat: 52.5200, lng: 13.4050 }, code: 'europe-west1' },
  { id: 'gcp-asia-east', provider: 'gcp', name: 'GCP Asia East', location: { lat: 35.6762, lng: 139.6503 }, code: 'asia-east1' },
  { id: 'azure-east-us', provider: 'azure', name: 'Azure East US', location: { lat: 40.7128, lng: -74.0060 }, code: 'eastus' },
  { id: 'azure-west-europe', provider: 'azure', name: 'Azure West Europe', location: { lat: 52.3676, lng: 4.9041 }, code: 'westeurope' },
  { id: 'azure-southeast-asia', provider: 'azure', name: 'Azure Southeast Asia', location: { lat: 1.3521, lng: 103.8198 }, code: 'southeastasia' },
]

// Transform API response to store format
function transformApiResponseToLatencyData(apiResponse: LatencyApiResponse): LatencyData[] {
  const data: LatencyData[] = []
  const timestamp = new Date(apiResponse.timestamp).getTime() || Date.now()
  
  apiResponse.pairs.forEach(pair => {
    // Find matching exchange and region
    const exchange = initialExchanges.find(e => e.name === pair.source)
    const region = initialCloudRegions.find(r => r.name === pair.destination)
    
    if (exchange && region) {
      data.push({
        id: `${exchange.id}-${region.id}`,
        exchangeId: exchange.id,
        regionId: region.id,
        latency: pair.latencyMs,
        timestamp,
      })
    }
  })
  
  return data
}

export const useLatencyStore = create<LatencyState>((set, get) => ({
  exchanges: initialExchanges,
  cloudRegions: initialCloudRegions,
  latencyData: [],
  historicalData: {},
  selectedExchange: null,
  selectedRegion: null,
  hoveredExchange: null,
  hoveredRegion: null,
  filterProvider: 'all',
  filterLatencyRange: { min: 0, max: 200 },
  isInitialized: false,
  timeRange: '24h',
  
  setSelectedExchange: (id) => set({ selectedExchange: id }),
  setSelectedRegion: (id) => set({ selectedRegion: id }),
  setHoveredExchange: (id) => set({ hoveredExchange: id }),
  setHoveredRegion: (id) => set({ hoveredRegion: id }),
  setFilterProvider: (provider) => set({ filterProvider: provider }),
  setFilterLatencyRange: (range) => set({ filterLatencyRange: range }),
  setTimeRange: (range) => set({ timeRange: range }),
  
  fetchRealTimeLatency: async () => {
    try {
      // Fetch from API route
      const response = await fetch('/api/latency', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        // Add cache control to ensure fresh data
        cache: 'no-store',
      })
      
      if (!response.ok) {
        throw new Error(`API returned ${response.status}`)
      }
      
      const apiResponse: LatencyApiResponse = await response.json()
      const newData = transformApiResponseToLatencyData(apiResponse)
      const { latencyData, historicalData } = get()
      
      // Update historical data
      newData.forEach(data => {
        const key = `${data.exchangeId}-${data.regionId}`
        if (!historicalData[key]) {
          historicalData[key] = []
        }
        historicalData[key].push({
          timestamp: data.timestamp,
          latency: data.latency,
        })
        // Keep only last 1000 points per pair
        if (historicalData[key].length > 1000) {
          historicalData[key] = historicalData[key].slice(-1000)
        }
      })
      
      set({ 
        latencyData: newData,
        historicalData: { ...historicalData },
        isInitialized: true,
      })
    } catch (error) {
      // Error handling - log in development, but don't break the app
      // In production, errors should be sent to error monitoring service
      if (process.env.NODE_ENV === 'development') {
        console.error('Error fetching latency data:', error)
      } else {
        // TODO: Send to error monitoring service (e.g., Sentry)
        // Sentry.captureException(error, { tags: { component: 'latencyStore' } })
      }
      
      // On error, still mark as initialized to prevent infinite retries
      // The API route itself has fallback, so this should rarely happen
      const { isInitialized } = get()
      if (!isInitialized) {
        set({ isInitialized: true })
      }
    }
  },
  
  updateHistoricalData: (pair, data) => {
    const { historicalData } = get()
    set({ historicalData: { ...historicalData, [pair]: data } })
  },
}))

