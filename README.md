# Latency Topology Visualizer

A Next.js application that displays a 3D world map visualizing exchange server locations and real-time/historical latency data across AWS, GCP, and Azure co-location regions for cryptocurrency trading infrastructure.

## Features

### Core Functionality

1. **3D World Map Display**
   - Interactive 3D globe visualization using Three.js
   - Smooth camera controls (rotate, zoom, pan)
   - Realistic Earth rendering with starfield background

2. **Exchange Server Locations**
   - Visual markers for major cryptocurrency exchanges (OKX, Deribit, Bybit, Binance, etc.)
   - Color-coded markers by cloud provider (AWS, GCP, Azure)
   - Hover/click interactions showing exchange details
   - Interactive selection and highlighting

3. **Real-time Latency Visualization**
   - Animated curved connections between exchanges and cloud regions
   - Color-coded latency indicators:
     - Green: Low latency (<50ms)
     - Yellow: Medium latency (50-100ms)
     - Red: High latency (>100ms)
   - Auto-updating every 8 seconds
   - Dynamic opacity based on latency values

4. **Historical Latency Trends**
   - Time-series charts showing historical latency data
   - Multiple time range options (1 hour, 24 hours, 7 days, 30 days)
   - Statistics display (min, max, average)
   - Multi-region comparison on single chart

5. **Cloud Provider Regions**
   - Visualization of AWS, GCP, and Azure regions
   - Distinct markers for each provider
   - Region information display on hover
   - Filtering by cloud provider

6. **Interactive Controls**
   - Control panel with filtering options
   - Search functionality for exchanges
   - Latency range filters
   - Provider-specific filtering
   - Collapsible panels for better UX

7. **Performance Dashboard**
   - Real-time performance metrics
   - Latency distribution statistics
   - Provider-specific performance analysis
   - Overall system status

8. **Responsive Design**
   - Mobile-friendly interface
   - Touch controls support
   - Adaptive layouts for different screen sizes

### Bonus Features

- **Dark/Light Theme Toggle**: System-aware theme switching with persistence
- **Export Functionality**: Export latency data as JSON or CSV
- **Animated Visualizations**: Smooth transitions and animations throughout
- **Performance Optimizations**: Efficient 3D rendering and state management

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **3D Rendering**: Three.js with React Three Fiber
- **3D Utilities**: @react-three/drei
- **State Management**: Zustand
- **Charts**: Recharts
- **Styling**: Tailwind CSS
- **Date Handling**: date-fns

## Prerequisites

- Node.js 18+ 
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd GoQuant
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
GoQuant/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx             # Main page component
│   └── globals.css          # Global styles
├── components/
│   ├── WorldMap3D.tsx       # 3D world map container
│   ├── Earth.tsx            # Earth sphere component
│   ├── ExchangeMarker.tsx   # Exchange location markers
│   ├── CloudRegionMarker.tsx # Cloud region markers
│   ├── LatencyConnection.tsx # Latency connection lines
│   ├── ControlPanel.tsx     # Control panel UI
│   ├── HistoricalChart.tsx  # Historical latency chart
│   ├── PerformanceDashboard.tsx # Performance metrics
│   ├── ExportButton.tsx     # Export functionality
│   └── ThemeProvider.tsx    # Theme context provider
├── store/
│   └── latencyStore.ts      # Zustand store for state management
├── types/
│   └── index.ts             # TypeScript type definitions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Usage

### Navigating the 3D Map

- **Rotate**: Click and drag to rotate the globe
- **Zoom**: Scroll or use pinch gestures
- **Pan**: Right-click and drag (or use trackpad gestures)

### Using Controls

1. **Control Panel** (left side):
   - Toggle dark/light theme
   - Search for exchanges
   - Filter by cloud provider
   - Adjust latency range
   - Select exchanges to view details

2. **Performance Dashboard** (right side):
   - View overall latency statistics
   - See latency distribution
   - Check provider-specific metrics

3. **Historical Chart** (bottom right):
   - Select an exchange to view historical data
   - Choose time range (1h, 24h, 7d, 30d)
   - View statistics (min, max, average)

4. **Export Button** (bottom left):
   - Export data as JSON
   - Export data as CSV

### Interacting with Markers

- **Hover**: Hover over exchange or region markers to see details
- **Click**: Click on exchange markers to select and view historical data
- **Legend**: Refer to the legend in the control panel for color coding

## Data Sources

Currently, the application uses mock data for demonstration purposes. The latency data is generated algorithmically to simulate real-world conditions. In a production environment, this would integrate with:

- Real-time latency monitoring APIs
- Cloud provider APIs for region data
- Exchange API endpoints for server locations

## Assumptions Made

1. **Mock Data**: Since real-time latency APIs may require authentication or have rate limits, the application uses simulated data that updates every 8 seconds.

2. **Exchange Locations**: Exchange server locations are approximated based on publicly available information. Actual server locations may vary.

3. **Cloud Regions**: Cloud provider region locations are based on publicly documented data center locations.

4. **Latency Calculation**: Latency values are simulated and represent estimated network latency between exchange servers and cloud regions.

## Performance Considerations

- 3D rendering is optimized using React Three Fiber's efficient rendering pipeline
- Historical data is limited to the last 1000 points per connection pair
- Memoization is used extensively to prevent unnecessary re-renders
- Lazy loading and code splitting are handled by Next.js

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- Integration with real latency monitoring APIs
- WebSocket support for real-time updates
- More granular time range selectors
- Network topology visualization
- Latency heatmap overlay
- Trading volume visualization
- Advanced filtering and search

## License

This project is confidential and intended solely for the GoQuant recruitment process.

## Contact

For questions or issues, please contact the GoQuant recruitment team.

---

**Note**: This application is a demonstration project created for the GoQuant recruitment process. All data is simulated for demo purposes.

