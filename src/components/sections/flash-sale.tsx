"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Zap, ArrowRight } from "lucide-react";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { useCatalog } from "@/lib/hooks/use-catalog";
import { formatPrice } from "@/lib/sample-data";
import { getCategoryGradient } from "@/lib/category-gradients";
import { cn } from "@/lib/utils";

export function FlashSale() {
  const { data: products = [] } = useCatalog({ badge: "sale", limit: 4 });
  const [endDate] = useState(() => new Date(Date.now() + 6 * 60 * 60 * 1000));

  if (products.length === 0) return null;

  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex flex-col items-center justify-between gap-4 md:flex-row"
        >
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10">
                <Zap size={16} className="text-red-400" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-red-400">
                Flash Sale
              </span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
              Limited Time Offers
            </h2>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-red-500/20 bg-gradient-to-r from-red-500/10 to-orange-500/5 px-6 py-3">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
              Ends in
            </span>
            <CountdownTimer targetDate={endDate} />
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((product, i) => (
            <motion.a
              key={product.id}
              href={`/product/${product.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 transition-all hover:border-[var(--g1-border-hover)] hover:shadow-[var(--g1-shadow-card)]"
            >
              <div
                className={cn(
                  "relative mb-3 aspect-square overflow-hidden rounded-xl bg-gradient-to-br",
                  getCategoryGradient(product.category)
                )}
              >
                <div className="flex h-full items-center justify-center">
                  {product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                    <video src={product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
                  ) : product.images?.[0] ? (
                    <Image src={product.images[0]} alt={product.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <span className="text-2xl font-bold text-[var(--g1-text-ghost)]">
                      G1ASS
                    </span>
                  )}
                </div>
                <span className="absolute left-2 top-2 rounded-full bg-red-500/90 px-2 py-0.5 text-[9px] font-bold text-white">
                  -30% OFF
                </span>
              </div>

              <div className="mb-1 text-[10px] uppercase tracking-wider text-[#c8a97e]">
                {product.brand}
              </div>
              <h3 className="mb-2 text-sm font-medium text-[var(--g1-text)] line-clamp-2 group-hover:text-[var(--g1-text)]">
                {product.title}
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-[var(--g1-text)]">
                  {formatPrice(Math.round(product.priceUSD * 0.7), "USD")}
                </span>
                <span className="text-xs text-[var(--g1-text-faint)] line-through">
                  {formatPrice(product.priceUSD, "USD")}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <a
            href="/deals"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-6 py-3 text-sm font-medium text-[var(--g1-text)] transition-all hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-badge-bg)]"
          >
            View All Deals
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
