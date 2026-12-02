"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

const STYLE_CARDS = [
  {
    tag: "BEST SELLERS",
    title: "Obsidian Audio",
    priceHint: "From $118",
    href: "/category/electronics",
    image: "/images/products/obsidian-headphones.jpg",
  },
  {
    tag: "LIMITED DROP",
    title: "Swiss Ceramic",
    priceHint: "From $429",
    href: "/product/g1_009",
    image: "/images/products/ceramic-watch.jpg",
  },
  {
    tag: "NEW ARRIVALS",
    title: "Designer Leather",
    priceHint: "From $268",
    href: "/category/fashion",
    image: "/images/products/midnight-tote.jpg",
  },
  {
    tag: "MAISON NOIR",
    title: "Fine Fragrance",
    priceHint: "From $62",
    href: "/category/beauty",
    image: "/images/products/noir-parfum.jpg",
  },
];

export function EditorialShowcase() {
  return (
    <section className="bg-[var(--g1-bg)] py-4 sm:py-6">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 md:px-8">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Sparkles size={15} className="text-[#c8a97e]" />
            <h2 className="text-base font-black uppercase tracking-tight text-[var(--g1-text)] sm:text-lg">
              Trending Styles
            </h2>
          </div>
          <Link
            href="/collections"
            className="text-xs font-bold text-[var(--g1-text-secondary)] hover:text-[#fa5238]"
          >
            All Lookbooks &gt;
          </Link>
        </div>

        <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-3.5">
          {STYLE_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative aspect-[4/4.6] w-[195px] shrink-0 overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-black shadow-sm sm:w-auto sm:aspect-[4/3.6]"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 640px) 195px, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

              {/* Top tag */}
              <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
                <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#dfc5a4] backdrop-blur-md">
                  {card.tag}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all group-hover:bg-[#c8a97e] group-hover:text-[#09090b]">
                  <ArrowUpRight size={14} />
                </span>
              </div>

              {/* Frosted caption bottom */}
              <div className="absolute inset-x-2.5 bottom-2.5 rounded-xl border border-white/15 bg-black/45 px-3 py-2.5 backdrop-blur-xl">
                <h3 className="text-sm font-extrabold text-white">
                  {card.title}
                </h3>
                <p className="mt-0.5 text-[11px] font-semibold text-[#dfc5a4]">
                  {card.priceHint} · Shop Edit
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
