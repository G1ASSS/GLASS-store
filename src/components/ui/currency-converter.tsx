"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRightLeft, ChevronDown } from "lucide-react";
import { useState } from "react";
import { formatPrice } from "@/lib/sample-data";

const FX_RATES: Record<string, { rate: number; symbol: string; flag: string }> = {
  MMK: { rate: 2100, symbol: "K", flag: "🇲🇲" },
  THB: { rate: 35.5, symbol: "฿", flag: "🇹🇭" },
  CNY: { rate: 7.25, symbol: "¥", flag: "🇨🇳" },
  USD: { rate: 1, symbol: "$", flag: "🇺🇸" },
  EUR: { rate: 0.92, symbol: "€", flag: "🇪🇺" },
};

interface CurrencyConverterProps {
  priceUSD: number;
  className?: string;
  compact?: boolean;
}

export function CurrencyConverter({
  priceUSD,
  className,
  compact = false,
}: CurrencyConverterProps) {
  const [currency, setCurrency] = useState("MMK");
  const [isOpen, setIsOpen] = useState(false);

  const fx = FX_RATES[currency];
  const convertedPrice = Math.ceil(priceUSD * fx.rate);

  if (compact) {
    return (
      <div className={cn("relative inline-flex items-center gap-1.5", className)}>
        <span className="text-sm font-bold text-[var(--g1-text)]">
          {formatPrice(convertedPrice, currency)}
        </span>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-0.5 rounded-md border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-1.5 py-0.5 text-[10px] text-[var(--g1-text-subtle)] transition-colors hover:text-[var(--g1-text-muted)]"
        >
          {fx.flag} {currency}
          <ChevronDown size={10} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -5, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -5, scale: 0.95 }}
              className="absolute right-0 top-full z-20 mt-1 w-36 overflow-hidden rounded-xl border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] backdrop-blur-3xl shadow-[var(--g1-shadow-card)]"
            >
              {Object.entries(FX_RATES).map(([code, info]) => (
                <button
                  key={code}
                  onClick={() => {
                    setCurrency(code);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition-colors hover:bg-[var(--g1-glass-bg)]",
                    currency === code
                      ? "text-[#c8a97e]"
                      : "text-[var(--g1-text-muted)]"
                  )}
                >
                  <span>{info.flag}</span>
                  <span className="flex-1">{code}</span>
                  <span className="text-[10px] text-[var(--g1-text-ghost)]">
                    {info.symbol}{(priceUSD * info.rate).toLocaleString()}
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5 backdrop-blur-xl",
        className
      )}
    >
      <div className="mb-3 flex items-center gap-2">
        <ArrowRightLeft size={14} className="text-[#c8a97e]" />
        <span className="text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
          Price Converter
        </span>
      </div>

      {/* USD input */}
      <div className="mb-3 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3">
        <p className="text-[10px] text-[var(--g1-text-faint)]">Original (USD)</p>
        <p className="text-lg font-bold text-[var(--g1-text)]">${priceUSD.toFixed(2)}</p>
      </div>

      {/* Arrow */}
      <div className="mb-3 flex justify-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
          <ArrowRightLeft size={12} className="text-[var(--g1-text-faint)]" />
        </div>
      </div>

      {/* Converted output */}
      <div className="rounded-xl border border-[#c8a97e]/10 bg-[#c8a97e]/[0.04] p-3">
        <div className="flex items-center justify-between">
          <p className="text-[10px] text-[#c8a97e]/60">Converted</p>
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-1 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-2 py-1 text-[11px] text-[var(--g1-text-muted)] transition-colors hover:text-[var(--g1-text)]"
            >
              {fx.flag} {currency}
              <ChevronDown size={10} />
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute right-0 top-full z-20 mt-1 w-32 overflow-hidden rounded-xl border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] backdrop-blur-3xl"
                >
                  {Object.entries(FX_RATES).map(([code, info]) => (
                    <button
                      key={code}
                      onClick={() => {
                        setCurrency(code);
                        setIsOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center gap-2 px-3 py-2 text-xs transition-colors hover:bg-[var(--g1-glass-bg)]",
                        currency === code ? "text-[#c8a97e]" : "text-[var(--g1-text-muted)]"
                      )}
                    >
                      {info.flag} {code}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-1 text-xl font-bold text-[var(--g1-text)]">
          {formatPrice(convertedPrice, currency)}
        </p>
        <p className="mt-1 text-[10px] text-[var(--g1-text-ghost)]">
          Rate: 1 USD = {fx.rate.toLocaleString()} {currency}
        </p>
      </div>

      {/* All currencies breakdown */}
      <div className="mt-4 space-y-1.5">
        {Object.entries(FX_RATES)
          .filter(([code]) => code !== currency)
          .map(([code, info]) => (
            <div
              key={code}
              className="flex items-center justify-between text-[11px]"
            >
              <span className="text-[var(--g1-text-faint)]">
                {info.flag} {code}
              </span>
              <span className="text-[var(--g1-text-subtle)]">
                {info.symbol}
                {Math.ceil(priceUSD * info.rate).toLocaleString()}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}
