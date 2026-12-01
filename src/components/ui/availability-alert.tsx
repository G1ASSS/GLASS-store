"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Check, Mail } from "lucide-react";

interface AvailabilityAlertProps {
  productId: string;
  productName: string;
}

export function AvailabilityAlert({ productId, productName }: AvailabilityAlertProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    console.log("Setting alert for:", { productId, email });
    setIsSubscribed(true);
    
    setTimeout(() => {
      setIsOpen(false);
      setIsSubscribed(false);
      setEmail("");
    }, 2000);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-6 py-3 font-semibold text-[var(--g1-text)] transition-all hover:bg-[var(--g1-badge-bg)]"
      >
        <Bell size={18} />
        Notify When Available
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 shadow-2xl backdrop-blur-xl"
            >
              {!isSubscribed ? (
                <>
                  <div className="mb-4 flex justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#c8a97e]/10">
                      <Bell size={32} className="text-[#c8a97e]" />
                    </div>
                  </div>

                  <h3 className="mb-2 text-center text-xl font-bold text-[var(--g1-text)]">
                    Get Notified
                  </h3>
                  <p className="mb-6 text-center text-sm text-[var(--g1-text-subtle)]">
                    We&apos;ll email you when <strong>{productName}</strong> is back in stock
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--g1-text-faint)]"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                        className="w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-3 pl-12 pr-4 text-sm text-[var(--g1-text)] outline-none transition-colors focus:border-[#c8a97e]/30"
                      />
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="flex-1 rounded-xl border border-[var(--g1-border)] py-3 text-sm font-medium text-[var(--g1-text)] transition-colors hover:bg-[var(--g1-badge-bg)]"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 rounded-xl bg-[#c8a97e] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b8997e]"
                      >
                        Notify Me
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="py-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mb-4 flex justify-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                      <Check size={32} className="text-green-400" />
                    </div>
                  </motion.div>
                  <h3 className="mb-2 text-xl font-bold text-[var(--g1-text)]">
                    You&apos;re All Set!
                  </h3>
                  <p className="text-sm text-[var(--g1-text-subtle)]">
                    We&apos;ll notify you at <strong>{email}</strong> when this item is available
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
