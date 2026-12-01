"use client";

import React from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  /** Optional fallback UI; if omitted the default G1ASS-styled card is shown. */
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * React class-based Error Boundary with a G1ASS design-system styled
 * fallback UI (dark theme, gold #c8a97e accent).
 *
 * Usage:
 * ```tsx
 * <ErrorBoundary>
 *   <SomeComponent />
 * </ErrorBoundary>
 * ```
 */
export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log to an external service in production
    console.error("[ErrorBoundary]", error, errorInfo);
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  private handleGoHome = () => {
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex min-h-[400px] items-center justify-center px-4">
          <div className="w-full max-w-md rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-8 text-center backdrop-blur-2xl">
            {/* Icon */}
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#c8a97e]/20 bg-[#c8a97e]/10">
              <AlertTriangle size={28} className="text-[#c8a97e]" />
            </div>

            {/* Heading */}
            <h2 className="mb-2 text-lg font-bold text-[var(--g1-text)]">
              Something Went Wrong
            </h2>
            <p className="mb-6 text-sm text-[var(--g1-text-faint)]">
              An unexpected error occurred. Please try again or return to the
              home page.
            </p>

            {/* Error details (dev only) */}
            {process.env.NODE_ENV === "development" && this.state.error && (
              <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/[0.05] p-3 text-left">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-red-400">
                  Error Details
                </p>
                <p className="font-mono text-xs text-red-300/80">
                  {this.state.error.message}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={this.handleRetry}
                className="flex min-w-[130px] items-center justify-center gap-2 rounded-full bg-[#c8a97e] px-5 py-2.5 text-sm font-semibold text-[#09090b] transition-all hover:bg-[#dfc5a4]"
              >
                <RefreshCw size={14} />
                Try Again
              </button>
              <button
                onClick={this.handleGoHome}
                className="flex min-w-[130px] items-center justify-center gap-2 rounded-full border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-5 py-2.5 text-sm font-medium text-[var(--g1-text-secondary)] transition-all hover:border-[var(--g1-border-hover)]"
              >
                <Home size={14} />
                Go Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
