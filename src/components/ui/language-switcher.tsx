"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Globe } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useUIStore } from "@/stores/ui-store";
import { SUPPORTED_LOCALES } from "@/i18n/use-translation";

export function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useUIStore((s) => s.activeLocale);
  const setLocale = useUIStore((s) => s.setLocale);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const current = SUPPORTED_LOCALES.find((l) => l.code === locale) ?? SUPPORTED_LOCALES[0];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 rounded-xl px-2 py-2 text-[var(--g1-icon)] transition-all hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)]"
        aria-label="Change language"
      >
        <Globe size={16} />
        <span className="hidden text-[10px] font-medium uppercase tracking-wider md:inline">
          {current.code}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-xl",
              "border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] backdrop-blur-3xl",
              "shadow-[var(--g1-shadow-card)]"
            )}
          >
            <div className="p-1">
              {SUPPORTED_LOCALES.map((loc) => (
                <button
                  key={loc.code}
                  onClick={() => {
                    setLocale(loc.code);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors",
                    locale === loc.code
                      ? "bg-[#c8a97e]/10 text-[#c8a97e]"
                      : "text-[var(--g1-text-secondary)] hover:bg-[var(--g1-glass-bg)]"
                  )}
                >
                  <span className="text-base">{loc.flag}</span>
                  <span className="text-xs font-medium">{loc.label}</span>
                  {locale === loc.code && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#c8a97e]" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
