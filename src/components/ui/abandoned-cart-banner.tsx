"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, X, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useCartStore } from "@/stores/cart-store";
import { usePathname } from "next/navigation";

export function AbandonedCartBanner() {
  const itemCount = useCartStore((s) => s.getItemCount());
  const pathname = usePathname();
  const [delayedShow, setDelayedShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const isEligible =
    !dismissed &&
    itemCount > 0 &&
    pathname !== "/cart" &&
    !pathname.startsWith("/checkout");

  useEffect(() => {
    if (!isEligible) return;
    const timer = setTimeout(() => setDelayedShow(true), 8000);
    return () => {
      clearTimeout(timer);
      setDelayedShow(false);
    };
  }, [isEligible]);

  const show = isEligible && delayedShow;

  const handleDismiss = () => {
    setDismissed(true);
    setDelayedShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className={cn(
            "fixed bottom-24 left-4 right-4 z-[45] mx-auto max-w-md md:bottom-6 md:left-auto md:right-6",
            "overflow-hidden rounded-2xl border border-[var(--g1-border-hover)] bg-[var(--g1-modal-bg)] backdrop-blur-3xl",
            "shadow-[var(--g1-shadow-card)]"
          )}
        >
          <div className="flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c8a97e]/10 border border-[#c8a97e]/20">
              <ShoppingBag size={18} className="text-[#c8a97e]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--g1-text)]">
                You left {itemCount} item{itemCount !== 1 ? "s" : ""} in
                your cart
              </p>
              <p className="text-xs text-[var(--g1-text-faint)]">
                Complete your order before they sell out
              </p>
            </div>
            <button
              onClick={handleDismiss}
              className="shrink-0 rounded-lg p-1.5 text-[var(--g1-text-ghost)] transition-colors hover:text-[var(--g1-text-muted)]"
            >
              <X size={14} />
            </button>
          </div>
          <a
            href="/cart"
            className="flex items-center justify-center gap-2 border-t border-[var(--g1-border)] py-3 text-xs font-semibold text-[#c8a97e] transition-colors hover:bg-[#c8a97e]/5"
          >
            View Cart
            <ArrowRight size={12} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
