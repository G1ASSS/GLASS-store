"use client";

import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a97e]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--g1-bg)]",
        "disabled:pointer-events-none disabled:opacity-40",
        // Variants
        {
          "bg-gradient-to-tr from-[#c8a97e] to-[#dfc5a4] text-[#09090b] shadow-[0_8px_24px_rgba(200,169,126,0.25)] hover:shadow-[0_16px_32px_rgba(200,169,126,0.4)] hover:-translate-y-0.5":
            variant === "primary",
          "border border-[var(--g1-border)] bg-[var(--g1-surface)]/40 text-[var(--g1-text)] shadow-sm backdrop-blur-xl hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-surface)]/80 hover:shadow-md hover:-translate-y-0.5":
            variant === "secondary",
          "text-[var(--g1-text-muted)] hover:text-[var(--g1-text)] hover:bg-[var(--g1-glass-bg)]":
            variant === "ghost",
          "bg-[var(--g1-glass-bg)] border border-[var(--g1-border)] backdrop-blur-3xl text-[var(--g1-text)] hover:bg-[var(--g1-glass-bg-hover)] hover:border-[var(--g1-border-hover)] hover:shadow-lg hover:-translate-y-0.5":
            variant === "glass",
        },
        // Sizes
        {
          "h-9 px-4 text-xs": size === "sm",
          "h-12 px-6 text-sm": size === "md",
          "h-14 px-8 text-base": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
