"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Thiri Aung",
    location: "Yangon, Myanmar",
    avatar: "TA",
    rating: 5,
    text: "G1ASS completely changed how I shop. Products from Japan and Korea arrive within a week. The quality is always exactly as described.",
    product: "SK-II Facial Treatment Essence",
  },
  {
    name: "Sarah Chen",
    location: "Bangkok, Thailand",
    avatar: "SC",
    rating: 5,
    text: "The AI recommendations are scarily accurate. I've discovered so many products I didn't know I needed. Customer service is top-notch too.",
    product: "AirPods Pro 2",
  },
  {
    name: "Min Thu",
    location: "Mandalay, Myanmar",
    avatar: "MT",
    rating: 5,
    text: "No more worrying about customs or hidden fees. Everything is transparent and the VIP program saves me so much on repeat orders.",
    product: "Dyson Airwrap",
  },
  {
    name: "Lina Park",
    location: "Singapore",
    avatar: "LP",
    rating: 4,
    text: "Fast delivery and authentic products every time. The comparison feature helped me choose between two similar items. Great experience overall.",
    product: "Tom Ford Lost Cherry",
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-[var(--g1-bg)] py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 text-center"
        >
          <span className="mb-1 block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#fa5238]">
            Verified Buyer Reviews
          </span>
          <h2 className="text-lg font-black uppercase tracking-tight text-[var(--g1-text)] sm:text-2xl">
            Loved Worldwide · 4.9 ★
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="group relative flex flex-col justify-between rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-surface)]/65 p-5 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8a97e]/40 dark:bg-white/[0.03]"
            >
              <div>
                <Quote
                  size={22}
                  className="absolute right-5 top-5 text-[#c8a97e]/25"
                />

                {/* Stars */}
                <div className="mb-3.5 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star
                      key={si}
                      size={12}
                      className={cn(
                        si < t.rating
                          ? "fill-[#c8a97e] text-[#c8a97e]"
                          : "text-[var(--g1-text-ghost)]"
                      )}
                    />
                  ))}
                </div>

                {/* Quote body */}
                <p className="mb-4 text-[13px] leading-relaxed text-[var(--g1-text-secondary)]">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>

              <div>
                <p className="mb-4 text-[11px] text-[var(--g1-text-faint)]">
                  Purchased:{" "}
                  <span className="font-medium text-[var(--g1-text-subtle)]">
                    {t.product}
                  </span>
                </p>

                <div className="flex items-center gap-3 border-t border-[var(--g1-border)] pt-3.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c8a97e]/30 bg-[#c8a97e]/15 text-[10px] font-bold text-[#966f38] dark:text-[#dfc5a4]">
                    {t.avatar}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[var(--g1-text)]">
                      {t.name}
                    </p>
                    <p className="truncate text-[10px] text-[var(--g1-text-faint)]">
                      {t.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social proof pill strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-surface)]/55 px-6 py-5 backdrop-blur-2xl sm:grid-cols-4 dark:bg-white/[0.02]"
        >
          {[
            { value: "4.9 / 5", label: "Average Client Rating" },
            { value: "50K+", label: "Orders Delivered" },
            { value: "99.2%", label: "Satisfaction Score" },
            { value: "24/7", label: "Personal Concierge" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-xl font-semibold text-[#a88a5e] dark:text-[#dfc5a4] md:text-2xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-[var(--g1-text-faint)]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
