"use client";

import Image from "next/image";
import {
  BookOpen,
  Cpu,
  Dumbbell,
  Gamepad2,
  Home,
  Shirt,
  Sparkles,
  Watch,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  electronics: Cpu,
  fashion: Shirt,
  beauty: Sparkles,
  accessories: Watch,
  "home-living": Home,
  home: Home,
  sports: Dumbbell,
  books: BookOpen,
  "toys-games": Gamepad2,
  toys: Gamepad2,
};

const CATEGORY_AMBIENT_MAP: Record<string, string> = {
  electronics: "from-sky-400/20 via-indigo-400/5 to-transparent",
  fashion: "from-[#c8a97e]/25 via-rose-400/10 to-transparent",
  beauty: "from-fuchsia-400/20 via-[#c8a97e]/10 to-transparent",
  accessories: "from-[#c8a97e]/25 via-amber-300/10 to-transparent",
  "home-living": "from-amber-400/20 via-stone-400/5 to-transparent",
  sports: "from-emerald-400/20 via-teal-400/5 to-transparent",
  books: "from-orange-300/20 via-[#c8a97e]/10 to-transparent",
  "toys-games": "from-violet-400/20 via-sky-400/5 to-transparent",
};

interface ProductMediaProps {
  product: Pick<Product, "title" | "brand" | "category" | "images">;
  className?: string;
  compact?: boolean;
}

/**
 * Renders product photography or video when available, or a cohesive
 * architectural glass plinth placeholder styled to the product category.
 */
export function ProductMedia({
  product,
  className,
  compact = false,
}: ProductMediaProps) {
  const mediaSrc = product.images?.[0];

  if (mediaSrc?.match(/\.(mp4|webm|ogg|mov)$/i)) {
    return (
      <video
        src={mediaSrc}
        className={cn("h-full w-full object-cover", className)}
        autoPlay
        loop
        muted
        playsInline
      />
    );
  }

  if (mediaSrc) {
    return (
      <Image
        src={mediaSrc}
        alt={product.title}
        fill
        sizes="(max-width: 768px) 50vw, 25vw"
        className={cn(
          "object-cover transition-transform duration-500 group-hover:scale-105",
          className
        )}
      />
    );
  }

  const categoryKey = product.category.trim().toLowerCase();
  const Icon = CATEGORY_ICON_MAP[categoryKey] ?? Sparkles;
  const ambient =
    CATEGORY_AMBIENT_MAP[categoryKey] ??
    "from-[#c8a97e]/20 via-white/5 to-transparent";

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4 select-none",
        className
      )}
    >
      {/* Ambient category aura */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-90 transition-transform duration-700 group-hover:scale-110",
          ambient
        )}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent dark:from-white/[0.08]" />

      {/* Concentric hairline ring */}
      <div
        className={cn(
          "relative flex items-center justify-center rounded-full border border-[#c8a97e]/25 bg-[var(--g1-surface)]/75 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)] backdrop-blur-xl transition-transform duration-500 group-hover:scale-105 dark:bg-white/[0.06]",
          compact ? "h-12 w-12" : "h-16 w-16 sm:h-20 sm:w-20"
        )}
      >
        <Icon
          size={compact ? 20 : 26}
          strokeWidth={1.35}
          className="text-[#a88a5e] dark:text-[#dfc5a4]"
        />
      </div>

      {/* Monogram brand pill */}
      {!compact && (
        <span className="relative mt-3 rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)]/70 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--g1-text-subtle)] backdrop-blur-md">
          {product.brand}
        </span>
      )}
    </div>
  );
}
