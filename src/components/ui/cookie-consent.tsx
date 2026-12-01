"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { useState, useEffect } from "react";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("g1ass-cookies-accepted");
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("g1ass-cookies-accepted", "true");
    setVisible(false);
  };

  const handleDecline = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className={cn(
            "fixed bottom-20 left-4 right-4 z-50 md:bottom-6 md:left-auto md:right-6 md:max-w-sm",
            "rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-modal-bg)] p-5 backdrop-blur-3xl",
            "shadow-[var(--g1-shadow-card)]"
          )}
        >
          <button
            onClick={handleDecline}
            className="absolute right-3 top-3 rounded-lg p-1 text-[var(--g1-text-faint)] transition-colors hover:text-[var(--g1-text)]"
          >
            <X size={14} />
          </button>

          <div className="mb-3 flex items-center gap-2">
            <Cookie size={16} className="text-[#c8a97e]" />
            <h3 className="text-sm font-bold text-[var(--g1-text)]">
              Cookie Preferences
            </h3>
          </div>
          <p className="mb-4 text-[11px] leading-relaxed text-[var(--g1-text-faint)]">
            We use cookies to enhance your shopping experience, personalize content, and analyze traffic. By clicking &quot;Accept&quot;, you consent to our use of cookies.
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleAccept}
              className="flex-1 rounded-xl bg-[#c8a97e] py-2.5 text-[11px] font-semibold text-[#09090b] transition-colors hover:bg-[#dfc5a4]"
            >
              Accept All
            </button>
            <button
              onClick={handleDecline}
              className="flex-1 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] py-2.5 text-[11px] font-medium text-[var(--g1-text-secondary)] transition-colors hover:border-[var(--g1-border-hover)]"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
