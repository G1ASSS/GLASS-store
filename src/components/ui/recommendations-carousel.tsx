"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { formatPrice } from "@/lib/sample-data";
import type { Product } from "@/types/product";

interface RecommendationsCarouselProps {
  title: string;
  products: Product[];
}

export function RecommendationsCarousel({ title, products }: RecommendationsCarouselProps) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    setScrollPosition(scrollLeft);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    
    const scrollAmount = 300;
    const newPosition = direction === "left" 
      ? scrollPosition - scrollAmount 
      : scrollPosition + scrollAmount;
    
    scrollContainerRef.current.scrollTo({
      left: newPosition,
      behavior: "smooth",
    });
  };

  if (products.length === 0) return null;

  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--g1-text)]">{title}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="rounded-lg border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-2 transition-all hover:bg-[var(--g1-badge-bg)] disabled:opacity-30"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className="rounded-lg border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-2 transition-all hover:bg-[var(--g1-badge-bg)] disabled:opacity-30"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        onScroll={checkScroll}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {products.map((product, index) => (
          <motion.a
            key={product.id}
            href={`/product/${product.id}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group w-64 shrink-0 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 transition-all hover:border-[var(--g1-border-hover)] hover:shadow-[var(--g1-shadow-card)]"
          >
            <div className="relative mb-3 aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-[var(--g1-badge-bg)] to-transparent">
              <div className="absolute inset-0 flex items-center justify-center">
                {product.images?.[0]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                  <video src={product.images[0]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
                ) : product.images?.[0] ? (
                  <Image src={product.images[0]} alt={product.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <span className="text-2xl font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
                )}
              </div>
            </div>

            <div className="mb-1 text-[10px] uppercase tracking-wider text-[#c8a97e]">
              {product.brand}
            </div>

            <h4 className="mb-2 text-sm font-medium text-[var(--g1-text)] line-clamp-2">
              {product.title}
            </h4>

            <div className="mb-2 flex items-center gap-1">
              <Star size={12} className="fill-[#c8a97e] text-[#c8a97e]" />
              <span className="text-xs font-semibold text-[var(--g1-text)]">
                {product.rating}
              </span>
              <span className="text-[10px] text-[var(--g1-text-faint)]">
                ({product.reviewCount})
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-[var(--g1-text)]">
                {formatPrice(product.priceUSD)}
              </span>
              {product.badge === "sale" && (
                <span className="text-xs text-green-400">-20%</span>
              )}
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
