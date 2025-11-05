import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Latency Topology Visualizer',
  description: '3D visualization of exchange server locations and latency data',
  keywords: ['latency', 'trading', 'cryptocurrency', 'visualization', '3D'],
  authors: [{ name: 'Chandu kalluru' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'noindex, nofollow', // Change to 'index, follow' if needed for production
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}

