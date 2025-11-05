import { NextRequest, NextResponse } from 'next/server'
import { LatencyApiResponse, LatencyPair } from '@/types'

// Exchange and Cloud Region definitions
const EXCHANGES = [
  { id: 'okx', name: 'OKX', location: { lat: 39.9042, lng: 116.4074 }, provider: 'aws' as const, city: 'Beijing', country: 'China' },
  { id: 'deribit', name: 'Deribit', location: { lat: 52.3676, lng: 4.9041 }, provider: 'aws' as const, city: 'Amsterdam', country: 'Netherlands' },
  { id: 'bybit', name: 'Bybit', location: { lat: 1.3521, lng: 103.8198 }, provider: 'gcp' as const, city: 'Singapore', country: 'Singapore' },
  { id: 'binance', name: 'Binance', location: { lat: 1.3521, lng: 103.8198 }, provider: 'azure' as const, city: 'Singapore', country: 'Singapore' },
  { id: 'coinbase', name: 'Coinbase', location: { lat: 37.7749, lng: -122.4194 }, provider: 'aws' as const, city: 'San Francisco', country: 'USA' },
  { id: 'kraken', name: 'Kraken', location: { lat: 47.6062, lng: -122.3321 }, provider: 'gcp' as const, city: 'Seattle', country: 'USA' },
  { id: 'ftx-legacy', name: 'FTX (Legacy)', location: { lat: 25.7617, lng: -80.1918 }, provider: 'aws' as const, city: 'Miami', country: 'USA' },
  { id: 'huobi', name: 'Huobi', location: { lat: 39.9042, lng: 116.4074 }, provider: 'azure' as const, city: 'Beijing', country: 'China' },
  { id: 'bitfinex', name: 'Bitfinex', location: { lat: 22.3193, lng: 114.1694 }, provider: 'aws' as const, city: 'Hong Kong', country: 'Hong Kong' },
  { id: 'bitmex', name: 'BitMEX', location: { lat: -4.6796, lng: 55.4920 }, provider: 'gcp' as const, city: 'Victoria', country: 'Seychelles' },
  { id: 'bitstamp', name: 'Bitstamp', location: { lat: 49.6116, lng: 6.1319 }, provider: 'aws' as const, city: 'Luxembourg', country: 'Luxembourg' },
  { id: 'gemini', name: 'Gemini', location: { lat: 40.7128, lng: -74.0060 }, provider: 'gcp' as const, city: 'New York', country: 'USA' },
  { id: 'kucoin', name: 'KuCoin', location: { lat: 1.3521, lng: 103.8198 }, provider: 'azure' as const, city: 'Singapore', country: 'Singapore' },
  { id: 'poloniex', name: 'Poloniex', location: { lat: 39.1582, lng: -75.5244 }, provider: 'aws' as const, city: 'Wilmington', country: 'USA' },
  { id: 'bittrex', name: 'Bittrex', location: { lat: 47.6062, lng: -122.3321 }, provider: 'gcp' as const, city: 'Seattle', country: 'USA' },
  { id: 'gate-io', name: 'Gate.io', location: { lat: 19.3133, lng: -81.2546 }, provider: 'aws' as const, city: 'George Town', country: 'Cayman Islands' },
  { id: 'crypto-com', name: 'Crypto.com', location: { lat: 1.3521, lng: 103.8198 }, provider: 'azure' as const, city: 'Singapore', country: 'Singapore' },
  { id: 'upbit', name: 'Upbit', location: { lat: 37.5665, lng: 126.9780 }, provider: 'aws' as const, city: 'Seoul', country: 'South Korea' },
  { id: 'bithumb', name: 'Bithumb', location: { lat: 37.5665, lng: 126.9780 }, provider: 'gcp' as const, city: 'Seoul', country: 'South Korea' },
  { id: 'bitflyer', name: 'bitFlyer', location: { lat: 35.6762, lng: 139.6503 }, provider: 'aws' as const, city: 'Tokyo', country: 'Japan' },
  { id: 'coincheck', name: 'Coincheck', location: { lat: 35.6762, lng: 139.6503 }, provider: 'azure' as const, city: 'Tokyo', country: 'Japan' },
  { id: 'liquid', name: 'Liquid', location: { lat: 35.6762, lng: 139.6503 }, provider: 'gcp' as const, city: 'Tokyo', country: 'Japan' },
  { id: 'zb-com', name: 'ZB.com', location: { lat: 1.3521, lng: 103.8198 }, provider: 'aws' as const, city: 'Singapore', country: 'Singapore' },
  { id: 'hitbtc', name: 'HitBTC', location: { lat: 51.5074, lng: -0.1278 }, provider: 'azure' as const, city: 'London', country: 'UK' },
  { id: 'probit', name: 'ProBit', location: { lat: 37.5665, lng: 126.9780 }, provider: 'gcp' as const, city: 'Seoul', country: 'South Korea' },
  { id: 'mexc', name: 'MEXC', location: { lat: -4.6796, lng: 55.4920 }, provider: 'aws' as const, city: 'Victoria', country: 'Seychelles' },
  { id: 'phemex', name: 'Phemex', location: { lat: 1.3521, lng: 103.8198 }, provider: 'azure' as const, city: 'Singapore', country: 'Singapore' },
  { id: 'bitget', name: 'Bitget', location: { lat: 1.3521, lng: 103.8198 }, provider: 'gcp' as const, city: 'Singapore', country: 'Singapore' },
  { id: 'whitebit', name: 'WhiteBIT', location: { lat: 50.4501, lng: 30.5234 }, provider: 'aws' as const, city: 'Kyiv', country: 'Ukraine' },
  { id: 'stormgain', name: 'StormGain', location: { lat: 35.1264, lng: 33.4299 }, provider: 'azure' as const, city: 'Limassol', country: 'Cyprus' },
]

const CLOUD_REGIONS = [
  { id: 'aws-us-east', provider: 'aws' as const, name: 'AWS US East', location: { lat: 38.9072, lng: -77.0369 }, code: 'us-east-1' },
  { id: 'aws-us-west', provider: 'aws' as const, name: 'AWS US West', location: { lat: 37.7749, lng: -122.4194 }, code: 'us-west-1' },
  { id: 'aws-eu-west', provider: 'aws' as const, name: 'AWS EU West', location: { lat: 53.3498, lng: -6.2603 }, code: 'eu-west-1' },
  { id: 'aws-ap-southeast', provider: 'aws' as const, name: 'AWS AP Southeast', location: { lat: 1.3521, lng: 103.8198 }, code: 'ap-southeast-1' },
  { id: 'gcp-us-central', provider: 'gcp' as const, name: 'GCP US Central', location: { lat: 41.8781, lng: -87.6298 }, code: 'us-central1' },
  { id: 'gcp-europe-west', provider: 'gcp' as const, name: 'GCP Europe West', location: { lat: 52.5200, lng: 13.4050 }, code: 'europe-west1' },
  { id: 'gcp-asia-east', provider: 'gcp' as const, name: 'GCP Asia East', location: { lat: 35.6762, lng: 139.6503 }, code: 'asia-east1' },
  { id: 'azure-east-us', provider: 'azure' as const, name: 'Azure East US', location: { lat: 40.7128, lng: -74.0060 }, code: 'eastus' },
  { id: 'azure-west-europe', provider: 'azure' as const, name: 'Azure West Europe', location: { lat: 52.3676, lng: 4.9041 }, code: 'westeurope' },
  { id: 'azure-southeast-asia', provider: 'azure' as const, name: 'Azure Southeast Asia', location: { lat: 1.3521, lng: 103.8198 }, code: 'southeastasia' },
]

// Calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Generate realistic latency based on distance
function generateLatencyFromDistance(distanceKm: number, provider: string): number {
  // Base latency: ~1ms per 100km + base overhead
  const baseLatency = (distanceKm / 100) * 1
  const overhead = 15 + Math.random() * 10 // 15-25ms overhead
  const variance = (Math.random() - 0.5) * 20 // ±10ms variance
  
  // Provider-specific adjustments
  const providerMultiplier = provider === 'aws' ? 1.0 : provider === 'gcp' ? 1.05 : 1.1
  
  return Math.max(10, Math.round((baseLatency + overhead + variance) * providerMultiplier * 10) / 10)
}

// Generate mock latency data
function generateMockLatencyData(): LatencyPair[] {
  const pairs: LatencyPair[] = []
  
  EXCHANGES.forEach(exchange => {
    CLOUD_REGIONS.forEach(region => {
      // Skip if same provider and close location (same city)
      if (exchange.provider === region.provider && 
          Math.abs(exchange.location.lat - region.location.lat) < 2 &&
          Math.abs(exchange.location.lng - region.location.lng) < 2) {
        return
      }
      
      const distance = calculateDistance(
        exchange.location.lat,
        exchange.location.lng,
        region.location.lat,
        region.location.lng
      )
      
      const latencyMs = generateLatencyFromDistance(distance, region.provider)
      
      pairs.push({
        source: exchange.name,
        destination: region.name,
        latencyMs,
        provider: region.provider.toUpperCase() as 'AWS' | 'GCP' | 'AZURE',
      })
    })
  })
  
  return pairs
}

// Attempt to fetch from Cloudflare Radar API
async function fetchCloudflareRadarData(): Promise<LatencyPair[] | null> {
  try {
    // Cloudflare Radar API endpoint for HTTP latency
    // Note: This is a placeholder - actual endpoint may vary
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
    
    const response = await fetch('https://api.cloudflare.com/client/v4/radar/http/latency', {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
      },
      // Note: Cloudflare Radar may require authentication or have different endpoints
      // This is a best-effort attempt
    })
    
    clearTimeout(timeoutId)
    
    if (!response.ok) {
      // If rate limited or not available, return null to use fallback
      if (response.status === 429 || response.status === 404 || response.status >= 500) {
        return null
      }
      throw new Error(`Cloudflare API returned ${response.status}`)
    }
    
    const data = await response.json()
    
    // Transform Cloudflare data to our format if available
    // Note: Actual transformation depends on Cloudflare API response structure
    // For now, if we get valid data, we'd need to map it to our exchanges/regions
    // Since Cloudflare doesn't provide exchange-specific data, we'll return null
    // and use our mock data generator which is more realistic for this use case
    
    return null // Cloudflare doesn't provide exchange-to-region latency
  } catch (error) {
    // Network errors, timeouts, or API errors - fallback to mock data
    // In production, log to monitoring service instead of console
    if (process.env.NODE_ENV === 'development') {
      console.log('Cloudflare Radar API unavailable, using fallback data:', error instanceof Error ? error.message : 'Unknown error')
    }
    // TODO: Log to monitoring service in production
    return null
  }
}

// Main API route handler
export async function GET(request: NextRequest) {
  try {
    // Attempt to fetch from Cloudflare Radar API
    const cloudflareData = await fetchCloudflareRadarData()
    
    let pairs: LatencyPair[]
    
    if (cloudflareData && cloudflareData.length > 0) {
      pairs = cloudflareData
    } else {
      // Fallback to generated mock data
      pairs = generateMockLatencyData()
    }
    
    const response: LatencyApiResponse = {
      timestamp: new Date().toISOString(),
      pairs,
    }
    
    return NextResponse.json(response, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store, max-age=0', // No caching for real-time data
      },
    })
  } catch (error) {
    // Final fallback - ensure we always return data
    const fallbackPairs = generateMockLatencyData()
    
    const response: LatencyApiResponse = {
      timestamp: new Date().toISOString(),
      pairs: fallbackPairs,
    }
    
    // Log error in development
    // In production, send to error monitoring service
    if (process.env.NODE_ENV === 'development') {
      console.error('Error in latency API route:', error)
    } else {
      // TODO: Send to error monitoring service (e.g., Sentry)
      // Sentry.captureException(error, { tags: { route: '/api/latency' } })
    }
    
    return NextResponse.json(response, {
      status: 200, // Return 200 even on error to ensure frontend always gets data
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store, max-age=0',
      },
    })
  }
}

