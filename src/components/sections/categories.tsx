"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { sampleCategories } from "@/lib/sample-data";
import { useRef, useState, useEffect } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Flame,
  Cpu,
  Shirt,
  Sparkles,
  Watch,
  Home,
  Dumbbell,
  BookOpen,
  Gamepad2,
  type LucideIcon,
} from "lucide-react";

const categoryIconMap: Record<string, LucideIcon> = {
  electronics: Cpu,
  fashion: Shirt,
  beauty: Sparkles,
  accessories: Watch,
  "home-living": Home,
  sports: Dumbbell,
  books: BookOpen,
  "toys-games": Gamepad2,
};

export function Categories() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 5);
      setShowRightArrow(Math.ceil(scrollLeft + clientWidth) < scrollWidth - 5);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth > 768 ? 400 : 250;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-20 md:py-32 bg-[var(--g1-bg)]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Minimal Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a88a5e]">
              Browse
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--g1-text)] sm:text-4xl md:text-5xl">
              Shop by Category
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {/* Scroll Navigation Arrows (Desktop/Tablet) */}
            <div className="hidden items-center gap-2 md:flex pr-4">
              <button
                onClick={() => scroll("left")}
                disabled={!showLeftArrow}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border transition-all",
                  showLeftArrow
                    ? "border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text)] hover:border-[#a88a5e] hover:text-[#a88a5e]"
                    : "cursor-not-allowed border-transparent bg-[var(--g1-badge-bg)] opacity-30 text-[var(--g1-icon)]"
                )}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => scroll("right")}
                disabled={!showRightArrow}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border transition-all",
                  showRightArrow
                    ? "border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text)] hover:border-[#a88a5e] hover:text-[#a88a5e]"
                    : "cursor-not-allowed border-transparent bg-[var(--g1-badge-bg)] opacity-30 text-[var(--g1-icon)]"
                )}
              >
                <ChevronRight size={18} />
              </button>
            </div>
            
            <a
              href="/search"
              className="group flex items-center gap-1.5 text-sm font-semibold text-[var(--g1-text-secondary)] transition-colors hover:text-[var(--g1-text)]"
            >
              View All
              <ChevronRight size={16} className="text-[#a88a5e] transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        {/* The Clean Grid */}
        <div className="relative">
          {/* Scroll Navigation Arrows (Mobile Overlays) */}
          {showLeftArrow && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -ml-2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--g1-border)] bg-[var(--g1-card-bg)]/80 text-[var(--g1-text)] backdrop-blur-md shadow-lg transition-all md:hidden"
            >
              <ChevronLeft size={18} />
            </button>
          )}
          {showRightArrow && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -mr-2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--g1-border)] bg-[var(--g1-card-bg)]/80 text-[var(--g1-text)] backdrop-blur-md shadow-lg transition-all md:hidden"
            >
              <ChevronRight size={18} />
            </button>
          )}

          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-8 md:mx-0 md:grid md:grid-cols-3 lg:grid-cols-5 md:gap-5 md:overflow-visible md:px-0 scroll-smooth"
          >
            {sampleCategories.map((cat, i) => (
              <motion.a
                key={cat.id}
                href={`/category/${cat.slug}`}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: i * 0.04,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "group relative flex min-w-[150px] flex-col items-center justify-center gap-5 rounded-[2rem]",
                  "bg-[var(--g1-card-bg)] border border-[var(--g1-border)] px-6 py-8 shadow-sm transition-all duration-400",
                  "hover:-translate-y-1.5 hover:border-[var(--g1-border-hover)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]",
                  "md:min-w-0"
                )}
              >
                {/* Clean Icon Container */}
                <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[var(--g1-surface)] transition-all duration-500 group-hover:bg-[#c8a97e]/10 group-hover:scale-110">
                  {(() => { 
                    const Icon = categoryIconMap[cat.slug]; 
                    return Icon ? (
                      <Icon size={32} strokeWidth={1} className="text-[var(--g1-text-secondary)] transition-colors duration-500 group-hover:text-[#a88a5e]" /> 
                    ) : null; 
                  })()}
                </div>
                
                {/* Text */}
                <div className="text-center w-full">
                  <h3 className="text-[15px] font-semibold text-[var(--g1-text)] transition-colors group-hover:text-[#a88a5e] whitespace-nowrap overflow-hidden text-ellipsis">
                    {cat.name}
                  </h3>
                  <span className="mt-1 block text-[11px] font-medium text-[var(--g1-text-faint)]">
                    {cat.productCount.toLocaleString()} items
                  </span>
                </div>
              </motion.a>
            ))}

            {/* Flash Deals Promo Card */}
            <motion.a
              href="/deals"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: sampleCategories.length * 0.04,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "group relative flex min-w-[150px] flex-col items-center justify-center gap-5 rounded-[2rem]",
                "bg-gradient-to-b from-[#c8a97e]/[0.05] to-transparent border border-[#c8a97e]/20 px-6 py-8 shadow-sm transition-all duration-400",
                "hover:-translate-y-1.5 hover:border-[#c8a97e]/40 hover:shadow-[0_20px_40px_rgba(200,169,126,0.12)]",
                "md:min-w-0 md:col-span-2 lg:col-span-1"
              )}
            >
              {/* Deals Icon Container */}
              <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-gradient-to-tr from-[#c8a97e]/10 to-[#c8a97e]/20 transition-all duration-500 group-hover:scale-110">
                <Flame size={32} strokeWidth={1.5} className="text-[#a88a5e] drop-shadow-sm transition-colors duration-500 group-hover:text-[#c8a97e]" />
              </div>

              {/* Deals Text */}
              <div className="text-center w-full">
                <h3 className="text-[15px] font-semibold text-[#a88a5e] transition-colors group-hover:text-[#c8a97e]">
                  Flash Deals
                </h3>
                <span className="mt-1 block text-[11px] font-medium text-[#c8a97e]/70">
                  Hot Offers
                </span>
              </div>
              
              {/* Ambient glow */}
              <div className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full bg-[#c8a97e]/10 blur-xl transition-opacity opacity-0 group-hover:opacity-100" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
