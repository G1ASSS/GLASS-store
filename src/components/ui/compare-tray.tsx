"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Scale } from "lucide-react";
import { useCompareStore } from "@/stores/compare-store";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function CompareTray() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const rawItems = useCompareStore((s) => s.items);
  const items = mounted ? rawItems : [];
  const removeItem = useCompareStore((s) => s.removeItem);
  const clearAll = useCompareStore((s) => s.clearAll);
  const router = useRouter();

  if (items.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={cn(
          "fixed bottom-20 left-1/2 z-40 -translate-x-1/2 md:bottom-6",
          "flex items-center gap-3 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] px-4 py-3 backdrop-blur-3xl",
          "shadow-[var(--g1-shadow-card)]"
        )}
      >
        <Scale size={16} className="shrink-0 text-[#c8a97e]" />

        {/* Items preview */}
        <div className="flex items-center gap-2">
          {items.map((item) => (
            <div key={item.id} className="relative">
              <div className="h-10 w-10 rounded-lg border border-[var(--g1-border)] bg-gradient-to-br from-white/[0.04] to-transparent flex items-center justify-center">
                <span className="text-[6px] font-bold text-[var(--g1-text-ghost)]">G1</span>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--g1-card-bg)] border border-[var(--g1-border)] text-[var(--g1-text-faint)] hover:text-red-400 transition-colors"
                aria-label={`Remove ${item.title} from comparison`}
              >
                <X size={8} />
              </button>
            </div>
          ))}

          {/* Empty slots */}
          {Array.from({ length: 3 - items.length }).map((_, i) => (
            <div
              key={`empty-${i}`}
              className="h-10 w-10 rounded-lg border border-dashed border-[var(--g1-border)] flex items-center justify-center"
            >
              <span className="text-[8px] text-[var(--g1-text-ghost)]">+</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[var(--g1-text-faint)]">
            {items.length}/3
          </span>
          <Button
            variant="primary"
            size="sm"
            onClick={() => router.push("/compare")}
            disabled={items.length < 2}
            className="text-[10px]"
          >
            Compare
            <ArrowRight size={12} />
          </Button>
          <button
            onClick={clearAll}
            className="rounded-lg p-1.5 text-[var(--g1-text-faint)] transition-colors hover:text-red-400"
            aria-label="Clear all comparisons"
          >
            <X size={14} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
