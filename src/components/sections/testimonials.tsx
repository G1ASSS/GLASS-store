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
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#c8a97e]">
            Trusted by Thousands
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
            What Our Customers Say
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5 transition-all duration-300 hover:border-[var(--g1-border-hover)]"
            >
              <Quote
                size={24}
                className="absolute right-4 top-4 text-[var(--g1-text-ghost)] opacity-30"
              />

              {/* Stars */}
              <div className="mb-3 flex gap-0.5">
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

              {/* Text */}
              <p className="mb-4 text-xs leading-relaxed text-[var(--g1-text-subtle)]">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Product tag */}
              <p className="mb-4 text-[10px] text-[var(--g1-text-faint)]">
                Purchased:{" "}
                <span className="font-medium text-[var(--g1-text-secondary)]">
                  {t.product}
                </span>
              </p>

              {/* Author */}
              <div className="flex items-center gap-2.5 border-t border-[var(--g1-border)] pt-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c8a97e]/10 text-[10px] font-bold text-[#c8a97e]">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--g1-text-secondary)]">
                    {t.name}
                  </p>
                  <p className="text-[10px] text-[var(--g1-text-faint)]">
                    {t.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social proof stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 md:gap-10"
        >
          {[
            { value: "4.9/5", label: "Average Rating" },
            { value: "50K+", label: "Happy Customers" },
            { value: "99.2%", label: "Satisfaction" },
            { value: "24/7", label: "Support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-lg font-bold text-[#c8a97e] md:text-xl">
                {stat.value}
              </p>
              <p className="text-[10px] text-[var(--g1-text-faint)]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
