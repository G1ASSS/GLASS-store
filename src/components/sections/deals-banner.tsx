"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { useMemo } from "react";

export function DealsBanner() {
  const dealEnd = useMemo(() => {
    const d = new Date();
    d.setHours(d.getHours() + 12);
    d.setMinutes(d.getMinutes() + 4);
    d.setSeconds(d.getSeconds() + 38);
    return d;
  }, []);

  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className={cn(
            "relative overflow-hidden rounded-3xl border border-[var(--g1-border)] p-8 md:p-12",
            "bg-gradient-to-br from-[#c8a97e]/[0.08] via-white/[0.03] to-[#7dd3fc]/[0.05]",
            "backdrop-blur-2xl"
          )}
        >
          {/* Background glow */}
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#c8a97e]/[0.08] blur-[80px]" />
          <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#7dd3fc]/[0.06] blur-[60px]" />

          <div className="relative z-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            {/* Left content */}
            <div className="max-w-lg">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#c8a97e]/10 px-3 py-1">
                <Flame size={14} className="text-[#c8a97e]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#c8a97e]">
                  Flash Deals
                </span>
              </div>

              <h2 className="mb-2 text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-4xl">
                Up to{" "}
                <span className="text-gradient-gold">60% Off</span>
              </h2>
              <p className="mb-4 text-sm text-[var(--g1-text-subtle)] md:text-base">
                Premium electronics and luxury accessories. Limited time offer —
                while supplies last.
              </p>

              {/* Countdown */}
              <div className="mb-6 flex items-center gap-2">
                <Clock size={14} className="text-[var(--g1-text-faint)]" />
                <span className="text-xs text-[var(--g1-text-faint)]">Ends in</span>
                <CountdownTimer targetDate={dealEnd} />
              </div>

              <Button
                variant="primary"
                className="group"
                onClick={() => (window.location.href = "/deals")}
              >
                Shop Deals
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button>
            </div>

            {/* Right: deal product cards */}
            <div className="flex gap-3">
              {[
                { name: "Headphones", price: "98,000 MMK", discount: "-40%" },
                { name: "Smartwatch", price: "534,000 MMK", discount: "-35%" },
              ].map((deal, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.3 + i * 0.1,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                  }}
                  className="w-36 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-glass-bg)] p-3 backdrop-blur-xl md:w-44 md:p-4"
                >
                  <div className={cn("mb-3 aspect-square rounded-xl bg-gradient-to-br", i === 0 ? "from-blue-500/[0.08] via-cyan-500/[0.04] to-transparent" : "from-blue-500/[0.08] via-cyan-500/[0.04] to-transparent")} />
                  <p className="text-xs font-medium text-[var(--g1-text-secondary)]">
                    {deal.name}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-sm font-bold text-[var(--g1-text)]">
                      {deal.price}
                    </span>
                    <span className="rounded bg-[#c8a97e]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#c8a97e]">
                      {deal.discount}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
