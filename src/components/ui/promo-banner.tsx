"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Tag, Percent, Gift, Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface PromoBannerProps {
  message: string;
  code?: string;
  discount?: string;
  type?: "info" | "success" | "warning" | "promo";
  dismissible?: boolean;
}

export function PromoBanner({
  message,
  code,
  discount,
  type = "promo",
  dismissible = true,
}: PromoBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [copied, setCopied] = useState(false);

  const accents = {
    info: "border-sky-500/25 text-sky-600 dark:text-sky-300",
    success: "border-emerald-500/25 text-emerald-600 dark:text-emerald-300",
    warning: "border-amber-500/25 text-amber-600 dark:text-amber-300",
    promo: "border-[#c8a97e]/30 text-[#966f38] dark:text-[#dfc5a4]",
  };

  const icons = {
    info: Tag,
    success: Gift,
    warning: Percent,
    promo: Tag,
  };

  const Icon = icons[type];

  const handleCopy = () => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className={cn(
            "relative overflow-hidden rounded-2xl border px-4 py-3 sm:px-5 sm:py-3.5",
            "bg-[var(--g1-surface)]/75 backdrop-blur-2xl shadow-sm dark:bg-white/[0.03]",
            accents[type]
          )}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#c8a97e]/[0.08] via-transparent to-[#7dd3fc]/[0.06]" />

          <div className="relative flex flex-wrap items-center gap-3 sm:flex-nowrap sm:gap-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-current/20 bg-current/10">
              <Icon size={17} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[var(--g1-text)]">
                {message}
              </p>
              {discount && (
                <p className="text-xs text-[var(--g1-text-subtle)]">
                  {discount}
                </p>
              )}
            </div>

            {code && (
              <button
                type="button"
                onClick={handleCopy}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wider transition-all",
                  "border border-[#c8a97e]/35 bg-[#c8a97e]/15 text-[#966f38] hover:bg-[#c8a97e]/25 dark:text-[#dfc5a4]"
                )}
              >
                {copied ? <Check size={13} /> : <Copy size={12} />}
                {copied ? "COPIED" : code}
              </button>
            )}

            {dismissible && (
              <button
                type="button"
                aria-label="Dismiss promo banner"
                onClick={() => setIsVisible(false)}
                className="shrink-0 rounded-full p-1.5 text-[var(--g1-icon)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)]"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
