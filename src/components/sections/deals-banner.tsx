"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Flame, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { ProductMedia } from "@/components/ui/product-media";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { formatPrice, sampleProducts } from "@/lib/sample-data";
import { getCategoryGradient } from "@/lib/category-gradients";

export function DealsBanner() {
  const [dealEnd] = useState(
    () => new Date(Date.now() + 12 * 60 * 60 * 1000 + 4 * 60 * 1000)
  );
  const { data } = useCatalog({ badge: "sale", limit: 2 });

  const showcaseDeals =
    data && data.length > 0 ? data.slice(0, 2) : sampleProducts.slice(0, 2);

  return (
    <section className="relative py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "relative overflow-hidden rounded-[2rem] border border-[#c8a97e]/25 p-6 sm:p-8 md:p-12",
            "bg-gradient-to-br from-[#c8a97e]/[0.12] via-[var(--g1-surface)]/80 to-[#7dd3fc]/[0.06]",
            "backdrop-blur-2xl shadow-[var(--g1-shadow-card)] dark:via-white/[0.03]"
          )}
        >
          {/* Ambient glow orbs */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c8a97e]/15 blur-[95px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[#7dd3fc]/10 blur-[80px]" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            {/* Left content */}
            <div className="lg:col-span-6">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c8a97e]/30 bg-[#c8a97e]/10 px-3.5 py-1">
                <Flame size={13} className="text-[#c8a97e]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#966f38] dark:text-[#dfc5a4]">
                  Private Sale Vault
                </span>
              </div>

              <h2 className="mb-3 font-display text-3xl font-medium tracking-tight text-[var(--g1-text)] sm:text-4xl md:text-5xl">
                Curated Drops Up to{" "}
                <span className="text-gradient-gold italic">60% Off</span>
              </h2>
              <p className="mb-6 max-w-lg text-sm leading-relaxed text-[var(--g1-text-subtle)] md:text-base">
                Limited seasonal allocations across flagship audio, fine timepieces,
                and luxury essentials — verified authentic with express dispatch.
              </p>

              {/* Countdown */}
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--g1-text-subtle)]">
                  <Clock size={14} className="text-[#c8a97e]" />
                  Offer closes in
                </span>
                <CountdownTimer targetDate={dealEnd} />
              </div>

              <Link
                href="/deals"
                className={cn(
                  "group inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold transition-all duration-300",
                  "bg-gradient-to-tr from-[#c8a97e] to-[#e4ccaa] text-[#09090b]",
                  "shadow-[0_10px_28px_rgba(200,169,126,0.25)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(200,169,126,0.4)]"
                )}
              >
                Enter Sale Vault
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Right: real clickable deal showcase cards */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-6">
              {showcaseDeals.map((deal, i) => {
                const discountPercent = i === 0 ? 35 : 30;
                const discountedLocal = Math.round(
                  (deal.localPrice ?? deal.priceUSD * 2100) *
                    (1 - discountPercent / 100)
                );

                return (
                  <motion.div
                    key={deal.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.15 + i * 0.1,
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={`/product/${deal.id}`}
                      className={cn(
                        "group block overflow-hidden rounded-2xl border border-[var(--g1-border)] p-3 sm:p-4",
                        "bg-[var(--g1-surface)]/75 backdrop-blur-xl transition-all duration-300 dark:bg-white/[0.04]",
                        "hover:-translate-y-1 hover:border-[#c8a97e]/45 hover:shadow-[var(--g1-shadow-card)]"
                      )}
                    >
                      <div
                        className={cn(
                          "relative mb-3 aspect-square overflow-hidden rounded-xl bg-gradient-to-br",
                          getCategoryGradient(deal.category)
                        )}
                      >
                        <ProductMedia product={deal} compact />
                        <span className="absolute left-2 top-2 rounded-full bg-[#c8a97e] px-2 py-0.5 text-[10px] font-bold text-[#09090b]">
                          -{discountPercent}%
                        </span>
                        <ArrowUpRight
                          size={14}
                          className="absolute right-2 top-2 text-[var(--g1-icon)] opacity-0 transition-all group-hover:opacity-100"
                        />
                      </div>

                      <p className="truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a88a5e] dark:text-[#dfc5a4]">
                        {deal.brand}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-semibold text-[var(--g1-text)] sm:text-sm">
                        {deal.title}
                      </p>
                      <div className="mt-1.5 flex items-baseline gap-2">
                        <span className="text-xs font-bold text-[var(--g1-text)] sm:text-sm">
                          {formatPrice(discountedLocal, deal.localCurrency)}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
