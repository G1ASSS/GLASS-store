"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Next.js 13+ global error page.
 * Displayed when an unhandled error occurs in a route segment.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an external reporting service in production
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--g1-bg)] px-4">
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/3 h-[500px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8a97e]/[0.03] blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-8 text-center backdrop-blur-2xl"
      >
        {/* Icon */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#c8a97e]/20 bg-[#c8a97e]/10">
          <AlertTriangle size={28} className="text-[#c8a97e]" />
        </div>

        {/* Heading */}
        <h1 className="mb-2 text-xl font-bold text-[var(--g1-text)]">
          Something Went Wrong
        </h1>
        <p className="mb-6 text-sm text-[var(--g1-text-faint)]">
          We encountered an unexpected error. Our team has been notified and is
          working on a fix.
        </p>

        {/* Error digest for support */}
        {error.digest && (
          <div className="mb-6 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--g1-text-ghost)]">
              Error Reference
            </p>
            <p className="font-mono text-xs text-[var(--g1-text-subtle)]">
              {error.digest}
            </p>
          </div>
        )}

        {/* Dev-only error details */}
        {process.env.NODE_ENV === "development" && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/[0.05] p-3 text-left">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-red-400">
              Dev Error Details
            </p>
            <p className="font-mono text-xs text-red-300/80 break-all">
              {error.message}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={reset}
            className="flex min-w-[130px] items-center justify-center gap-2 rounded-full bg-[#c8a97e] px-5 py-2.5 text-sm font-semibold text-[#09090b] transition-all hover:bg-[#dfc5a4]"
          >
            <RefreshCw size={14} />
            Try Again
          </button>
          <button
            onClick={() => (window.location.href = "/")}
            className="flex min-w-[130px] items-center justify-center gap-2 rounded-full border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-5 py-2.5 text-sm font-medium text-[var(--g1-text-secondary)] transition-all hover:border-[var(--g1-border-hover)]"
          >
            <Home size={14} />
            Go Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
