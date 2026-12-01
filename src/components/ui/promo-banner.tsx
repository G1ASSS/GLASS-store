"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Tag, Percent, Gift } from "lucide-react";
import { useState } from "react";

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

  const colors = {
    info: "from-blue-500/10 to-blue-500/5 border-blue-500/20 text-blue-400",
    success: "from-green-500/10 to-green-500/5 border-green-500/20 text-green-400",
    warning: "from-orange-500/10 to-orange-500/5 border-orange-500/20 text-orange-400",
    promo: "from-[#c8a97e]/10 to-[#c8a97e]/5 border-[#c8a97e]/20 text-[#c8a97e]",
  };

  const icons = {
    info: Tag,
    success: Gift,
    warning: Percent,
    promo: Tag,
  };

  const Icon = icons[type];

  const handleCopy = () => {
    if (code) {
      navigator.clipboard.writeText(code);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`relative overflow-hidden rounded-2xl border bg-gradient-to-r p-4 ${colors[type]}`}
        >
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
              <Icon size={20} />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{message}</p>
              {discount && (
                <p className="text-xs opacity-80">{discount}</p>
              )}
            </div>

            {code && (
              <button
                onClick={handleCopy}
                className="shrink-0 rounded-lg border border-current/20 bg-white/[0.04] px-4 py-2 text-xs font-bold tracking-wider transition-all hover:bg-white/[0.08]"
              >
                {code}
              </button>
            )}

            {dismissible && (
              <button
                onClick={() => setIsVisible(false)}
                className="shrink-0 rounded-lg p-2 transition-colors hover:bg-white/[0.06]"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
