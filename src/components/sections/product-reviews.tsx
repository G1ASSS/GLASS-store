"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Star, ThumbsUp, MessageSquare, User } from "lucide-react";
import { useState } from "react";

interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  helpful: number;
  verified: boolean;
  location?: string;
}

const sampleReviews: Review[] = [
  {
    id: "r1",
    author: "Aung Kyaw",
    rating: 5,
    date: "Feb 28, 2026",
    title: "Absolutely worth every kyat",
    body: "Premium quality, fast shipping to Yangon. The packaging was luxurious and the product exceeded my expectations. Will definitely order again from G1ASS.",
    helpful: 24,
    verified: true,
    location: "Yangon, Myanmar",
  },
  {
    id: "r2",
    author: "Sarah Chen",
    rating: 4,
    date: "Feb 15, 2026",
    title: "Great product, slight delay",
    body: "Product quality is top-notch. Shipping took a bit longer than expected (12 days instead of 7) but customer service was responsive. The item itself is beautiful.",
    helpful: 11,
    verified: true,
    location: "Bangkok, Thailand",
  },
  {
    id: "r3",
    author: "Min Thu",
    rating: 5,
    date: "Jan 30, 2026",
    title: "Best purchase this year",
    body: "I've been looking for this everywhere locally and couldn't find it. G1ASS delivered it to my doorstep in perfect condition. The cross-border process was seamless.",
    helpful: 18,
    verified: true,
    location: "Mandalay, Myanmar",
  },
  {
    id: "r4",
    author: "Wei Lin",
    rating: 3,
    date: "Jan 12, 2026",
    title: "Good but not great",
    body: "The product itself is fine, works as described. I expected slightly better build quality for the price point. Packaging was excellent though.",
    helpful: 5,
    verified: false,
    location: "Kunming, China",
  },
];

interface ProductReviewsProps {
  productRating: number;
  reviewCount: number;
}

export function ProductReviews({
  productRating,
  reviewCount,
}: ProductReviewsProps) {
  const [sortBy, setSortBy] = useState<"recent" | "helpful">("helpful");
  const [helpedIds, setHelpedIds] = useState<Set<string>>(new Set());

  const ratingDistribution = [
    { stars: 5, percent: 68 },
    { stars: 4, percent: 20 },
    { stars: 3, percent: 8 },
    { stars: 2, percent: 3 },
    { stars: 1, percent: 1 },
  ];

  const sortedReviews = [...sampleReviews].sort((a, b) =>
    sortBy === "helpful" ? b.helpful - a.helpful : 0
  );

  const markHelpful = (id: string) => {
    setHelpedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="mt-12 border-t border-[var(--g1-border)] pt-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-1">
          <MessageSquare size={16} className="text-[#c8a97e]" />
          <h2 className="text-lg font-bold text-[var(--g1-text)]">
            Customer Reviews
          </h2>
        </div>
        <p className="text-xs text-[var(--g1-text-faint)]">
          {reviewCount.toLocaleString()} reviews from verified buyers
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Left: Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
        >
          {/* Overall score */}
          <div className="mb-5 text-center">
            <p className="text-4xl font-bold text-[var(--g1-text)]">
              {productRating}
            </p>
            <div className="mt-1 flex items-center justify-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < Math.floor(productRating)
                      ? "fill-[#c8a97e] text-[#c8a97e]"
                      : "text-[var(--g1-text-ghost)]"
                  }
                />
              ))}
            </div>
            <p className="mt-1 text-[10px] text-[var(--g1-text-faint)]">
              Based on {reviewCount.toLocaleString()} reviews
            </p>
          </div>

          {/* Distribution bars */}
          <div className="space-y-2">
            {ratingDistribution.map((row) => (
              <div key={row.stars} className="flex items-center gap-2">
                <span className="w-3 text-right text-[10px] font-medium text-[var(--g1-text-subtle)]">
                  {row.stars}
                </span>
                <Star size={9} className="shrink-0 fill-[#c8a97e] text-[#c8a97e]" />
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--g1-border)]">
                  <div
                    className="h-full rounded-full bg-[#c8a97e] transition-all"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-7 text-right text-[10px] text-[var(--g1-text-faint)]">
                  {row.percent}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Reviews list */}
        <div className="md:col-span-2">
          {/* Sort */}
          <div className="mb-4 flex gap-2">
            {(["helpful", "recent"] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setSortBy(opt)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider transition-all",
                  sortBy === opt
                    ? "bg-[#c8a97e]/10 text-[#c8a97e]"
                    : "text-[var(--g1-text-faint)] hover:text-[var(--g1-text-subtle)]"
                )}
              >
                {opt === "helpful" ? "Most Helpful" : "Most Recent"}
              </button>
            ))}
          </div>

          {/* Review cards */}
          <div className="space-y-3">
            {sortedReviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.05,
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                }}
                className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4"
              >
                {/* Author row */}
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--g1-badge-bg)]">
                      <User size={14} className="text-[var(--g1-text-subtle)]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-[var(--g1-text)]">
                          {review.author}
                        </span>
                        {review.verified && (
                          <span className="rounded-full bg-green-500/10 px-1.5 py-px text-[8px] font-semibold text-green-400">
                            Verified
                          </span>
                        )}
                      </div>
                      <p className="text-[9px] text-[var(--g1-text-faint)]">
                        {review.location && `${review.location} · `}
                        {review.date}
                      </p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, si) => (
                      <Star
                        key={si}
                        size={10}
                        className={
                          si < review.rating
                            ? "fill-[#c8a97e] text-[#c8a97e]"
                            : "text-[var(--g1-text-ghost)]"
                        }
                      />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <h4 className="mb-1 text-xs font-semibold text-[var(--g1-text-secondary)]">
                  {review.title}
                </h4>
                <p className="text-[11px] leading-relaxed text-[var(--g1-text-subtle)]">
                  {review.body}
                </p>

                {/* Helpful */}
                <div className="mt-3 flex items-center gap-3">
                  <button
                    onClick={() => markHelpful(review.id)}
                    className={cn(
                      "flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] transition-all",
                      helpedIds.has(review.id)
                        ? "bg-[#c8a97e]/10 text-[#c8a97e]"
                        : "text-[var(--g1-text-faint)] hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text-subtle)]"
                    )}
                  >
                    <ThumbsUp size={10} />
                    Helpful ({review.helpful + (helpedIds.has(review.id) ? 1 : 0)})
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
