'use client'

import React, { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
    }
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to error reporting service in production
    if (process.env.NODE_ENV === 'production') {
      // TODO: Integrate with error monitoring service (e.g., Sentry)
      // Sentry.captureException(error, { extra: errorInfo })
    } else {
      console.error('Error caught by boundary:', error, errorInfo)
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="w-full h-screen flex items-center justify-center bg-black text-[#00ff41] p-4">
          <div className="glass-panel p-6 rounded-sm border-2 border-[#00ff41]/30 max-w-md w-full text-center">
            <h2 className="text-xl font-bold mb-4 text-[#00ff41]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {'>_'} ERROR
            </h2>
            <p className="text-sm text-[#00ff88] mb-4" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              Something went wrong. Please refresh the page.
            </p>
            {this.state.error && (
              <details className="text-xs text-[#00ff88]/70 mb-4 text-left">
                <summary className="cursor-pointer mb-2">Error Details</summary>
                <pre className="bg-black/50 p-2 rounded overflow-auto max-h-32">
                  {this.state.error.message}
                </pre>
              </details>
            )}
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null })
                window.location.reload()
              }}
              className="btn-hacker-primary px-4 py-2 text-sm"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {'>_'} RELOAD
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

