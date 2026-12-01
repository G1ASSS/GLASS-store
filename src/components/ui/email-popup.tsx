"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Gift } from "lucide-react";

export function EmailSubscriptionPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const hasSeenPopup = localStorage.getItem("emailPopupSeen");
    const hasSubscribed = localStorage.getItem("emailSubscribed");

    if (!hasSeenPopup && !hasSubscribed) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 5000); // Show after 5 seconds

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem("emailPopupSeen", "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    console.log("Subscribing email:", email);
    setIsSubmitted(true);
    localStorage.setItem("emailSubscribed", "true");

    setTimeout(() => {
      setIsVisible(false);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-8 shadow-2xl backdrop-blur-xl"
          >
            <button
              onClick={handleClose}
              className="absolute right-4 top-4 rounded-lg p-2 transition-colors hover:bg-[var(--g1-badge-bg)]"
            >
              <X size={20} className="text-[var(--g1-text-subtle)]" />
            </button>

            {!isSubmitted ? (
              <>
                <div className="mb-6 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#c8a97e]/20 to-[#c8a97e]/10">
                    <Gift size={32} className="text-[#c8a97e]" />
                  </div>
                </div>

                <h2 className="mb-2 text-center text-2xl font-bold text-[var(--g1-text)]">
                  Get 10% Off Your First Order
                </h2>
                <p className="mb-6 text-center text-sm text-[var(--g1-text-subtle)]">
                  Subscribe to our newsletter and receive exclusive deals, new arrivals, and special offers.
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

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#c8a97e] py-3 font-semibold text-white transition-all hover:bg-[#b8997e]"
                  >
                    Get My 10% Off
                  </button>

                  <p className="text-center text-xs text-[var(--g1-text-faint)]">
                    By subscribing, you agree to our Privacy Policy
                  </p>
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
                    <Mail size={32} className="text-green-400" />
                  </div>
                </motion.div>
                <h3 className="mb-2 text-xl font-bold text-[var(--g1-text)]">
                  Thank You!
                </h3>
                <p className="text-sm text-[var(--g1-text-subtle)]">
                  Check your email for your 10% discount code
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
