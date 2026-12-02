"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Sparkles, Ticket } from "lucide-react";
import { cn } from "@/lib/utils";
import { AVAILABLE_PROMOS } from "@/lib/promos";
import { useToastStore } from "@/stores/toast-store";

interface CategoryBubble {
  label: string;
  href: string;
  image: string;
  tag?: string;
  tagColor?: string;
  highlightRing?: boolean;
}

const CATEGORY_BUBBLES: CategoryBubble[] = [
  {
    label: "Flash Sale",
    href: "/deals",
    image: "/images/products/obsidian-headphones.jpg",
    tag: "HOT",
    tagColor: "bg-gradient-to-r from-[#fa5238] to-[#f97316] text-white",
    highlightRing: true,
  },
  {
    label: "New In",
    href: "/search?sortBy=newest",
    image: "/images/products/crystal-smartwatch.jpg",
    tag: "NEW",
    tagColor: "bg-emerald-500 text-white",
    highlightRing: true,
  },
  {
    label: "Audio",
    href: "/category/electronics",
    image: "/images/products/obsidian-headphones.jpg",
  },
  {
    label: "Fashion",
    href: "/category/fashion",
    image: "/images/products/midnight-tote.jpg",
  },
  {
    label: "Beauty",
    href: "/category/beauty",
    image: "/images/products/noir-parfum.jpg",
  },
  {
    label: "Watches",
    href: "/category/accessories",
    image: "/images/products/ceramic-watch.jpg",
    tag: "VIP",
    tagColor: "bg-[#09090b] text-[#dfc5a4]",
    highlightRing: true,
  },
  {
    label: "Skincare",
    href: "/search?category=beauty",
    image: "/luxury_hero_bg.png",
  },
  {
    label: "Collections",
    href: "/collections",
    image: "/images/hero-showcase.jpg",
  },
];

export function Categories() {
  const [collectedCodes, setCollectedCodes] = useState<Record<string, boolean>>({});
  const addToast = useToastStore((s) => s.addToast);

  const handleCollect = (code: string, description: string) => {
    navigator.clipboard?.writeText(code);
    setCollectedCodes((prev) => ({ ...prev, [code]: true }));
    addToast({
      type: "success",
      title: `Coupon ${code} collected!`,
      description,
    });
  };

  return (
    <section className="bg-[var(--g1-bg)] py-4 sm:py-6">
      <div className="mx-auto max-w-7xl space-y-5 px-3 sm:px-6 md:px-8">
        {/* Foil-Stamped Metallic Glass Coupon Zone */}
        <div className="relative overflow-hidden rounded-2xl border border-[#c8a97e]/25 bg-[var(--g1-surface)] p-3.5 shadow-sm sm:p-4">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#c8a97e]/[0.06] via-transparent to-[#fa5238]/[0.05]" />

          <div className="relative mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-tr from-[#c8a97e] to-[#ebd4b4] text-[#09090b]">
                <Ticket size={12} />
              </span>
              <span className="text-xs font-black uppercase tracking-wider text-[var(--g1-text)]">
                VIP Coupon Vault
              </span>
              <span className="hidden items-center gap-1 text-[11px] text-[var(--g1-text-subtle)] sm:inline-flex">
                <Sparkles size={11} className="text-[#c8a97e]" />
                Collect &amp; apply at checkout
              </span>
            </div>
            <Link
              href="/deals"
              className="text-[11px] font-bold text-[#fa5238] hover:underline"
            >
              All Offers &gt;
            </Link>
          </div>

          <div className="no-scrollbar relative flex gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 md:grid-cols-4">
            {AVAILABLE_PROMOS.map((promo) => {
              const isCollected = !!collectedCodes[promo.code];
              const headline =
                promo.type === "percent"
                  ? `${promo.value}% OFF`
                  : promo.code === "FREESHIP"
                    ? "FREE SHIP"
                    : `$${promo.value} OFF`;

              return (
                <div
                  key={promo.code}
                  className={cn(
                    "relative flex min-w-[218px] shrink-0 items-center justify-between overflow-hidden rounded-xl border px-3.5 py-2.5 transition-all sm:min-w-0",
                    "border-[#c8a97e]/30 bg-gradient-to-br from-[#c8a97e]/[0.11] via-[var(--g1-surface)] to-[#fa5238]/[0.06] dark:via-white/[0.03]"
                  )}
                >
                  {/* Foil left accent bar */}
                  <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#dfc5a4] via-[#c8a97e] to-[#fa5238]" />

                  {/* Perforated notches */}
                  <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[var(--g1-surface)]" />

                  <div className="min-w-0 pl-1.5 pr-2">
                    <p className="text-base font-black leading-none text-[#b58749] dark:text-[#dfc5a4]">
                      {headline}
                    </p>
                    <p className="mt-1 truncate text-[10px] font-semibold text-[var(--g1-text-secondary)]">
                      {promo.minOrder > 0
                        ? `Orders $${promo.minOrder}+`
                        : "All orders · No min."}
                    </p>
                    <p className="mt-0.5 text-[10px] font-bold tracking-wider text-[var(--g1-text-faint)]">
                      {promo.code}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCollect(promo.code, promo.description)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide transition-all active:scale-95",
                      isCollected
                        ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                        : "bg-gradient-to-tr from-[#09090b] to-[#27272a] text-white shadow-sm hover:from-[#fa5238] hover:to-[#f97316] dark:from-[#c8a97e] dark:to-[#ebd4b4] dark:text-[#09090b]"
                    )}
                  >
                    {isCollected ? (
                      <>
                        <Check size={10} />
                        Saved
                      </>
                    ) : (
                      "Collect"
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Halo-Ring Circular Category Bubbles */}
        <div className="grid grid-cols-4 gap-x-2 gap-y-4 sm:gap-4 md:grid-cols-8">
          {CATEGORY_BUBBLES.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="group flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="relative h-16 w-16 sm:h-[74px] sm:w-[74px]">
                <div
                  className={cn(
                    "h-full w-full rounded-full p-[2.5px] transition-all duration-300",
                    cat.highlightRing
                      ? "bg-gradient-to-tr from-[#fa5238] via-[#c8a97e] to-[#dfc5a4]"
                      : "bg-gradient-to-tr from-[var(--g1-border)] via-[#c8a97e]/35 to-[var(--g1-border)] group-hover:from-[#c8a97e] group-hover:to-[#fa5238]"
                  )}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[var(--g1-bg)] bg-[var(--g1-surface-elevated)]">
                    <Image
                      src={cat.image}
                      alt={cat.label}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                {cat.tag && (
                  <span
                    className={cn(
                      "absolute -right-1 -top-1 rounded-full px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wide shadow",
                      cat.tagColor
                    )}
                  >
                    {cat.tag}
                  </span>
                )}
              </div>

              <span className="mt-1.5 line-clamp-1 text-[11px] font-bold text-[var(--g1-text)] group-hover:text-[#b58749] dark:group-hover:text-[#dfc5a4]">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
