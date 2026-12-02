"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles,
  Tag,
  Truck,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/sample-data";

interface BannerSlide {
  id: string;
  eyebrow: string;
  headline: string;
  accent: string;
  subcopy: string;
  ctaLabel: string;
  ctaHref: string;
  badgeText: string;
  backdropImage: string;
  overlayClass: string;
  spotlightImage: string;
}

const HERO_SLIDES: BannerSlide[] = [
  {
    id: "mega-sale",
    eyebrow: "G1ASS MEGA SEASON EVENT",
    headline: "UP TO 60% OFF",
    accent: "EXTRA 20% WITH GLASS20",
    subcopy:
      "Shop curated luxury tech, designer leather, horology & signature scents.",
    ctaLabel: "SHOP MEGA SALE",
    ctaHref: "/deals",
    badgeText: "HOT DEALS",
    backdropImage: "/images/hero-showcase.jpg",
    overlayClass:
      "from-[#09090b]/95 via-[#181214]/82 to-[#fa5238]/25",
    spotlightImage: "/images/products/obsidian-headphones.jpg",
  },
  {
    id: "new-arrivals",
    eyebrow: "NEW ARRIVALS · 2026 EDIT",
    headline: "NEXT-GEN DROPS",
    accent: "CURATED TOKYO & PARIS",
    subcopy:
      "Freshly arrived ceramic automatic watches, titanium wearables & fragrances.",
    ctaLabel: "EXPLORE NEW IN",
    ctaHref: "/search?sortBy=newest",
    badgeText: "NEW IN",
    backdropImage: "/images/hero-showcase.jpg",
    overlayClass:
      "from-[#09090b]/95 via-[#10141c]/82 to-[#7dd3fc]/20",
    spotlightImage: "/images/products/crystal-smartwatch.jpg",
  },
  {
    id: "welcome-offer",
    eyebrow: "EXCLUSIVE FIRST ORDER",
    headline: "10% OFF STOREWIDE",
    accent: "CODE: WELCOME10",
    subcopy:
      "Instant savings with zero minimum purchase — claim coupons directly below.",
    ctaLabel: "CLAIM & SHOP",
    ctaHref: "/search",
    badgeText: "WELCOME10",
    backdropImage: "/images/hero-showcase.jpg",
    overlayClass:
      "from-[#09090b]/95 via-[#1c1610]/82 to-[#c8a97e]/25",
    spotlightImage: "/images/products/noir-parfum.jpg",
  },
];

const QUICK_TABS = [
  { label: "All", href: "/search", hot: false },
  { label: "New In", href: "/search?sortBy=newest", hot: false },
  { label: "Flash Sale", href: "/deals", hot: true },
  { label: "Electronics", href: "/category/electronics", hot: false },
  { label: "Fashion", href: "/category/fashion", hot: false },
  { label: "Beauty", href: "/category/beauty", hot: false },
  { label: "Watches", href: "/category/accessories", hot: false },
  { label: "Collections", href: "/collections", hot: false },
  { label: "VIP", href: "/vip", hot: false },
];

const TICKER_ITEMS = [
  { icon: Truck, text: "FREE EXPRESS SHIPPING OVER $200" },
  { icon: Tag, text: "10% OFF FIRST ORDER · CODE: WELCOME10" },
  { icon: Flame, text: "FLASH SALE UP TO 60% OFF DAILY" },
  { icon: Sparkles, text: "20% OFF $100+ · CODE: GLASS20" },
];

const HERO_SUPER_DEALS = [
  {
    id: "g1_001",
    title: "Obsidian Headphones",
    tag: "-40%",
    salePrice: 147000,
    origPrice: 245000,
    image: "/images/products/obsidian-headphones.jpg",
  },
  {
    id: "g1_002",
    title: "Crystal Smartwatch",
    tag: "-35%",
    salePrice: 578500,
    origPrice: 890000,
    image: "/images/products/crystal-smartwatch.jpg",
  },
];

export function HomePromoTicker() {
  return (
    <div className="bg-[var(--g1-bg)] pt-16">
      <div className="overflow-hidden bg-gradient-to-r from-[#09090b] via-[#1a1513] to-[#09090b] py-1.5 text-white dark:border-y dark:border-white/10">
        <div className="animate-marquee flex items-center gap-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex shrink-0 items-center gap-2 text-[10px] font-bold tracking-[0.15em]"
                >
                  <Icon size={11} className="text-[#dfc5a4]" />
                  <span>{item.text}</span>
                </div>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Sticky quick-category navigation bar anchored directly below the fixed
 * site header so category links remain accessible throughout homepage scroll.
 */
export function StickyCategoryNav() {
  return (
    <nav
      aria-label="Quick categories"
      className="sticky top-16 z-30 border-b border-[var(--g1-border)] bg-[var(--g1-surface)]/90 backdrop-blur-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:bg-[#09090b]/85"
    >
      <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-3 py-2 sm:px-6 md:px-8">
        {QUICK_TABS.map((tab, idx) => (
          <Link
            key={tab.label}
            href={tab.href}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold transition-all",
              idx === 0
                ? "bg-gradient-to-tr from-[#09090b] to-[#27272a] text-white shadow-sm dark:from-[#dfc5a4] dark:to-[#c8a97e] dark:text-[#09090b]"
                : tab.hot
                  ? "border border-[#fa5238]/30 bg-[#fa5238]/12 text-[#fa5238] hover:bg-[#fa5238]/20"
                  : "text-[var(--g1-text)] hover:bg-[var(--g1-badge-bg)]"
            )}
          >
            {tab.hot && <Flame size={11} className="fill-current" />}
            {tab.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(id);
  }, []);

  const current = HERO_SLIDES[slideIndex];

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="relative bg-[var(--g1-bg)] pt-3">
      {/* Hero Cockpit: Campaign Carousel + Super Deals Rail */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6 md:px-8">
        <div className="grid gap-3 lg:grid-cols-12">
          {/* Primary Glass Campaign Banner */}
          <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#09090b] shadow-lg lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.35 }}
                className="relative flex min-h-[225px] items-center justify-between overflow-hidden px-5 py-6 sm:min-h-[285px] sm:px-9 md:min-h-[325px]"
              >
                {/* Atmospheric Backdrop */}
                <Image
                  src={current.backdropImage}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover object-center opacity-50"
                />
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-r",
                    current.overlayClass
                  )}
                />

                {/* Copy Column */}
                <div className="relative z-10 max-w-md pr-2">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="rounded-full bg-gradient-to-r from-[#fa5238] to-[#f97316] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow">
                      {current.badgeText}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">
                      {current.eyebrow}
                    </span>
                  </div>

                  <h1 className="text-2xl font-black uppercase leading-[0.98] tracking-tight text-white sm:text-4xl md:text-[2.75rem]">
                    {current.headline}
                  </h1>

                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#dfc5a4]/40 bg-[#c8a97e]/20 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#f3dfbe] backdrop-blur-md">
                    <Sparkles size={11} />
                    {current.accent}
                  </p>

                  <p className="mt-2.5 hidden max-w-sm text-xs leading-relaxed text-white/80 sm:block sm:text-sm">
                    {current.subcopy}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <Link
                      href={current.ctaHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-tr from-[#c8a97e] to-[#ebd4b4] px-5 py-2 text-xs font-black uppercase tracking-wider text-[#09090b] shadow-[0_8px_24px_rgba(200,169,126,0.35)] transition-transform hover:scale-105 sm:px-6 sm:py-2.5"
                    >
                      {current.ctaLabel}
                      <ChevronRight size={14} />
                    </Link>

                    <Link
                      href="/vip"
                      className="hidden items-center gap-1 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-xl transition-colors hover:bg-white/20 sm:inline-flex"
                    >
                      VIP Access
                    </Link>
                  </div>
                </div>

                {/* Right Frosted Spotlight Product Card */}
                <Link
                  href="/deals"
                  className="relative z-10 hidden shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-white/10 p-1.5 backdrop-blur-xl transition-transform duration-500 hover:scale-105 xs:block sm:block"
                >
                  <div className="relative h-32 w-28 overflow-hidden rounded-xl bg-black sm:h-48 sm:w-40 md:h-56 md:w-48">
                    <Image
                      src={current.spotlightImage}
                      alt={current.headline}
                      fill
                      sizes="200px"
                      className="object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#dfc5a4]">
                        Limited Pick
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* Desktop Controls */}
            <button
              type="button"
              aria-label="Previous banner"
              onClick={prevSlide}
              className="absolute left-2.5 top-1/2 z-20 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white opacity-0 backdrop-blur-md transition-opacity hover:bg-black/75 group-hover:opacity-100 md:flex"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              aria-label="Next banner"
              onClick={nextSlide}
              className="absolute right-2.5 top-1/2 z-20 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white opacity-0 backdrop-blur-md transition-opacity hover:bg-black/75 group-hover:opacity-100 md:flex"
            >
              <ChevronRight size={16} />
            </button>

            <div className="absolute bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setSlideIndex(idx)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    idx === slideIndex ? "w-5 bg-[#dfc5a4]" : "w-1.5 bg-white/40"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Right "Super Deals" Dock */}
          <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-surface)] p-3 shadow-sm lg:col-span-4 lg:flex lg:flex-col lg:justify-between">
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-[#fa5238] text-white">
                  <Zap size={12} className="fill-current" />
                </span>
                <span className="text-xs font-black uppercase tracking-wider text-[var(--g1-text)]">
                  Super Deals
                </span>
              </div>
              <Link
                href="/deals"
                className="text-[11px] font-bold text-[#fa5238] hover:underline"
              >
                All &gt;
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5 lg:flex-1 lg:grid-cols-1 lg:gap-2.5">
              {HERO_SUPER_DEALS.map((deal) => (
                <Link
                  key={deal.id}
                  href={`/product/${deal.id}`}
                  className="group flex items-center gap-2.5 overflow-hidden rounded-xl border border-[var(--g1-border)] bg-[var(--g1-surface-elevated)]/70 p-2 transition-all hover:border-[#c8a97e]/50 hover:shadow-sm"
                >
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-black sm:h-20 sm:w-16 lg:h-[96px] lg:w-20">
                    <Image
                      src={deal.image}
                      alt={deal.title}
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-1 top-1 rounded bg-[#fa5238] px-1 py-0.2 text-[9px] font-black text-white">
                      {deal.tag}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-[var(--g1-text)]">
                      {deal.title}
                    </p>
                    <p className="mt-1 text-sm font-black text-[#fa5238]">
                      {formatPrice(deal.salePrice, "MMK")}
                    </p>
                    <p className="text-[10px] text-[var(--g1-text-faint)] line-through">
                      {formatPrice(deal.origPrice, "MMK")}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
