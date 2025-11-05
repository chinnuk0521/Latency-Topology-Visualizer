export interface Location {
  lat: number
  lng: number
}

export interface Exchange {
  id: string
  name: string
  location: Location
  provider: 'aws' | 'gcp' | 'azure'
  city: string
  country: string
}

export interface CloudRegion {
  id: string
  provider: 'aws' | 'gcp' | 'azure'
  name: string
  location: Location
  code: string
}

export interface LatencyData {
  id: string
  exchangeId: string
  regionId: string
  latency: number
  timestamp: number
}

export interface HistoricalDataPoint {
  timestamp: number
  latency: number
}

export type TimeRange = '1h' | '24h' | '7d' | '30d'

// API Response Types
export interface LatencyPair {
  source: string
  destination: string
  latencyMs: number
  provider: 'AWS' | 'GCP' | 'AZURE'
}

export interface LatencyApiResponse {
  timestamp: string
  pairs: LatencyPair[]
}

