"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Variant {
  id: string;
  name: string;
  available: boolean;
}

interface VariantSelectorProps {
  label: string;
  variants: Variant[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  type?: "size" | "color";
}

export function VariantSelector({
  label,
  variants,
  selectedId,
  onSelect,
  type = "size",
}: VariantSelectorProps) {
  return (
    <div>
      <label className="mb-3 block text-sm font-semibold text-[var(--g1-text)]">
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant, i) => {
          const isSelected = selectedId === variant.id;
          const isAvailable = variant.available;

          return (
            <motion.button
              key={variant.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => isAvailable && onSelect(variant.id)}
              disabled={!isAvailable}
              className={cn(
                "relative rounded-lg border px-4 py-2.5 text-sm font-medium transition-all",
                isSelected && isAvailable
                  ? "border-[#c8a97e] bg-[#c8a97e] text-white shadow-lg"
                  : isAvailable
                  ? "border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text)] hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-badge-bg)]"
                  : "cursor-not-allowed border-[var(--g1-border)] bg-[var(--g1-badge-bg)] text-[var(--g1-text-faint)] opacity-50"
              )}
            >
              {type === "color" && (
                <span
                  className="mr-2 inline-block h-3 w-3 rounded-full border border-[var(--g1-border)]"
                  style={{ backgroundColor: variant.name.toLowerCase() }}
                />
              )}
              {variant.name}
              {!isAvailable && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="h-px w-full rotate-45 bg-red-400" />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
