"use client";

import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "elevated" | "subtle";
  hover?: boolean;
}

export function GlassCard({
  children,
  className,
  variant = "default",
  hover = false,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border transition-all duration-300",
        {
          // Dark mode variants
          "bg-[var(--g1-glass-bg)] border-[var(--g1-border)] backdrop-blur-2xl shadow-[var(--g1-shadow-card)]":
            variant === "default",
          "bg-[var(--g1-glass-bg-hover)] border-[var(--g1-border-hover)] backdrop-blur-3xl shadow-[var(--g1-shadow-card)]":
            variant === "elevated",
          "bg-[var(--g1-card-bg)] border-[var(--g1-border)] backdrop-blur-xl":
            variant === "subtle",
          // Hover state
          "hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-glass-bg-hover)] hover:shadow-[var(--g1-shadow-card)]":
            hover,
        },
        className
      )}
    >
      {children}
    </div>
  );
}
