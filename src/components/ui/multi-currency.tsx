"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DollarSign, ChevronDown } from "lucide-react";

interface Currency {
  code: string;
  symbol: string;
  name: string;
  rate: number;
}

const currencies: Currency[] = [
  { code: "USD", symbol: "$", name: "US Dollar", rate: 1 },
  { code: "EUR", symbol: "€", name: "Euro", rate: 0.92 },
  { code: "GBP", symbol: "£", name: "British Pound", rate: 0.79 },
  { code: "MMK", symbol: "K", name: "Myanmar Kyat", rate: 2100 },
  { code: "THB", symbol: "฿", name: "Thai Baht", rate: 35.5 },
  { code: "SGD", symbol: "S$", name: "Singapore Dollar", rate: 1.35 },
];

interface MultiCurrencyProps {
  priceUSD: number;
}

export function MultiCurrency({ priceUSD }: MultiCurrencyProps) {
  const [selectedCurrency, setSelectedCurrency] = useState(currencies[0]);
  const [isOpen, setIsOpen] = useState(false);

  const convertedPrice = priceUSD * selectedCurrency.rate;
  const formattedPrice = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: selectedCurrency.code === "MMK" ? 0 : 2,
    maximumFractionDigits: selectedCurrency.code === "MMK" ? 0 : 2,
  }).format(convertedPrice);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2 text-sm transition-all hover:bg-[var(--g1-badge-bg)]"
      >
        <DollarSign size={16} className="text-[var(--g1-text-subtle)]" />
        <span className="font-semibold text-[var(--g1-text)]">
          {selectedCurrency.symbol}{formattedPrice}
        </span>
        <span className="text-xs text-[var(--g1-text-subtle)]">
          {selectedCurrency.code}
        </span>
        <ChevronDown size={14} className="text-[var(--g1-text-subtle)]" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-2 shadow-xl backdrop-blur-xl"
            >
              <div className="mb-2 px-3 py-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-subtle)]">
                  Select Currency
                </h4>
              </div>
              <div className="space-y-1">
                {currencies.map((currency) => {
                  const price = priceUSD * currency.rate;
                  const formatted = new Intl.NumberFormat('en-US', {
                    minimumFractionDigits: currency.code === "MMK" ? 0 : 2,
                    maximumFractionDigits: currency.code === "MMK" ? 0 : 2,
                  }).format(price);

                  return (
                    <button
                      key={currency.code}
                      onClick={() => {
                        setSelectedCurrency(currency);
                        setIsOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition-all ${
                        selectedCurrency.code === currency.code
                          ? "bg-[#c8a97e]/10 text-[#c8a97e]"
                          : "text-[var(--g1-text)] hover:bg-[var(--g1-badge-bg)]"
                      }`}
                    >
                      <div>
                        <div className="font-semibold">
                          {currency.symbol}{formatted}
                        </div>
                        <div className="text-xs opacity-70">
                          {currency.name}
                        </div>
                      </div>
                      <div className="text-xs font-mono opacity-70">
                        {currency.code}
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-2 border-t border-[var(--g1-border)] px-3 py-2 text-xs text-[var(--g1-text-faint)]">
                Rates updated daily
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
