"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Info, X } from "lucide-react";
import { useState, useEffect } from "react";

export function WelcomeBanner() {
  const [isVisible, setIsVisible] = useState(false);

  // Show only once per browser session
  useEffect(() => {
    const hasSeenBanner = sessionStorage.getItem("g1ass_welcome_shown");
    if (!hasSeenBanner) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("g1ass_welcome_shown", "true");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-nav-bg)] shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
          >
            <button
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--g1-text-muted)] transition-colors hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)] z-10"
            >
              <X size={20} />
            </button>

            <div className="relative p-6 sm:p-8">
              <div className="mb-6 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c8a97e]/10 border border-[#c8a97e]/20">
                  <Info size={24} className="text-[#c8a97e]" />
                </div>
              </div>

              <div className="space-y-4 text-center text-sm md:text-base leading-relaxed tracking-wide text-[var(--g1-text-muted)]">
                <p>
                  <strong className="text-[var(--g1-text)]">G1ASS Store</strong> မှ နွေးထွေးစွာ ကြိုဆိုပါတယ်ခင်ဗျာ။ လက်ရှိမှာတော့ ကျွန်တော်တို့ဆီက ပစ္စည်းလေးတွေ အကုန်လုံး Stock ပြတ်သွားလို့ Pre-order နဲ့ပဲ မှာယူလို့ ရဦးမှာဖြစ်ပါတယ်။
                </p>
                <p>
                  ပစ္စည်းများကို အရည်အသွေး အကောင်းဆုံးနဲ့ လူကြီးမင်းတို့ရဲ့ လက်ဝယ်ကို ပို့ဆောင်ခ အတန်ဆုံးနဲ့အမြန်ဆုံးရောက်ရှိအောင် အသေချာဆုံး စီစဉ်ပေးနေတာမို့ စိတ်ချယုံကြည်စွာ မှာယူနိုင်ပါတယ်ခင်ဗျာ။
                </p>
                <p className="font-semibold text-[#c8a97e] pt-2">
                  G1ASS Storeကို ယုံကြည်စွာနဲ့ အားပေးကြတဲ့အတွက် အထူးပင် ကျေးဇူးတင်ရှိပါတယ်ခင်ဗျာ။
                </p>
              </div>

              <button
                onClick={handleClose}
                className="mt-8 w-full rounded-full bg-[#c8a97e] px-4 py-3 text-sm font-semibold tracking-wide text-[#09090b] transition-all hover:bg-[#d4b993]"
              >
                Continue to Store
              </button>
            </div>
            
            {/* Decorative golden bottom line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c8a97e] to-transparent opacity-50" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
