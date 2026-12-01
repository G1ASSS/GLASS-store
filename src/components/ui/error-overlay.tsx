"use client";

import { cn } from "@/lib/utils";
import { AlertTriangle, RefreshCw, X } from "lucide-react";

interface ErrorOverlayProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  className?: string;
}

export function ErrorOverlay({
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  onRetry,
  onDismiss,
  className,
}: ErrorOverlayProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-[var(--g1-overlay)] backdrop-blur-md",
        className
      )}
    >
      <div className="relative mx-4 max-w-md rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-glass-bg)] p-8 text-center backdrop-blur-3xl">
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="absolute right-4 top-4 rounded-full p-2 text-[var(--g1-text-subtle)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text-secondary)]"
          >
            <X size={18} />
          </button>
        )}

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
          <AlertTriangle size={28} />
        </div>

        <h3 className="mb-2 text-xl font-semibold tracking-tight text-[var(--g1-text)]">
          {title}
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-[var(--g1-text-muted)]">{message}</p>

        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--g1-border-hover)] bg-[var(--g1-glass-bg)] px-6 py-3 text-sm font-medium text-[var(--g1-text)] transition-all hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-glass-bg-hover)]"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}
