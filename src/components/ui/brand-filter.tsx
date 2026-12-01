"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandFilterProps {
  brands: string[];
  selectedBrands: string[];
  onToggleBrand: (brand: string) => void;
  onClear: () => void;
}

export function BrandFilter({
  brands,
  selectedBrands,
  onToggleBrand,
  onClear,
}: BrandFilterProps) {
  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[var(--g1-text)]">
          Filter by Brand
        </h3>
        {selectedBrands.length > 0 && (
          <button
            onClick={onClear}
            className="text-xs text-[var(--g1-text-subtle)] underline transition-colors hover:text-[var(--g1-text)]"
          >
            Clear ({selectedBrands.length})
          </button>
        )}
      </div>

      <div className="space-y-2">
        {brands.map((brand, i) => {
          const isSelected = selectedBrands.includes(brand);
          return (
            <motion.button
              key={brand}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onToggleBrand(brand)}
              className={cn(
                "flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm transition-all",
                isSelected
                  ? "border-[#c8a97e] bg-[#c8a97e]/10 text-[#c8a97e]"
                  : "border-[var(--g1-border)] bg-[var(--g1-input-bg)] text-[var(--g1-text)] hover:bg-[var(--g1-badge-bg)]"
              )}
            >
              <span className="font-medium">{brand}</span>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c8a97e]"
                >
                  <Check size={12} className="text-white" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
