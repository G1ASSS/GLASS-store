"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Globe, ShieldCheck, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useTranslation } from "@/i18n/use-translation";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.15,
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export function Hero() {
  const { t } = useTranslation();
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--g1-bg)]">
      {/* ── Background Image ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/luxury_hero_bg.png"
          alt="Luxury Glass Architecture"
          fill
          priority
          className="object-cover object-center opacity-90 mix-blend-multiply dark:mix-blend-screen dark:opacity-20 dark:invert transition-all duration-700"
        />
      </div>

      {/* Overlays to ensure text is perfectly legible */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[var(--g1-bg)] via-[var(--g1-bg)]/60 to-[var(--g1-bg)]/20 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-[var(--g1-bg)]/20 backdrop-blur-[2px] pointer-events-none" />

      {/* Top fade for header blend */}
      <div className="absolute left-0 right-0 top-0 z-0 h-40 bg-gradient-to-b from-[var(--g1-bg)] to-transparent pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center md:px-8 mt-16">
        {/* Overline badge */}
        <motion.div
           variants={fadeUp}
           initial="hidden"
           animate="visible"
           custom={0}
           className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--g1-border)] bg-[var(--g1-surface)]/60 px-5 py-2 backdrop-blur-xl shadow-sm"
        >
          <Sparkles size={14} className="text-[#c8a97e]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--g1-text-secondary)]">
            {t("hero.badge")}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="mb-8 font-display"
        >
          <span className="block text-5xl font-light leading-[1.05] tracking-tight text-[var(--g1-text)] sm:text-7xl md:text-8xl lg:text-9xl drop-shadow-sm">
            {t("hero.headline1")}
            <span className="relative inline-block mx-3 text-transparent bg-clip-text bg-gradient-to-br from-[#c8a97e] to-[#8a6e45] dark:from-[#dfc5a4] dark:to-[#c8a97e] italic pr-2">
              {t("hero.headline2")}
            </span>
          </span>
          <span className="mt-1 block text-5xl font-light leading-[1.05] tracking-tight text-[var(--g1-text)] sm:text-7xl md:text-8xl lg:text-9xl drop-shadow-sm">
            Meets Glass
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="mx-auto mb-12 max-w-2xl text-base leading-relaxed text-[var(--g1-text-muted)] sm:text-lg md:text-xl font-medium"
        >
          {t("hero.subheadline")}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          <Button
            variant="primary"
            size="lg"
            className="group min-w-[220px]"
            onClick={() => (window.location.href = "/search")}
          >
            {t("hero.cta1")}
            <ArrowRight
              size={18}
              className="ml-1 transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="min-w-[220px]"
            onClick={() => (window.location.href = "/deals")}
          >
            {t("hero.cta2")}
          </Button>
        </motion.div>

        {/* Animated Stats Bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
        >
          {[
            { icon: Sparkles, label: "AI-Curated", value: "12K+", desc: "Products" },
            { icon: Globe, label: "Global Shipping", value: "140+", desc: "Countries" },
            { icon: ShieldCheck, label: "Secure Payments", value: "99.9%", desc: "Uptime" },
            { icon: Headphones, label: "24/7 Support", value: "<2min", desc: "Response" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-3 rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-surface)]/40 p-5 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.04)] transition-transform hover:-translate-y-1"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c8a97e]/20 to-transparent border border-[#c8a97e]/10">
                  <Icon size={18} className="text-[#c8a97e]" />
                </div>
                <div className="text-center">
                  <AnimatedCounter value={stat.value} />
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--g1-text-faint)]">
                    {stat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[var(--g1-bg)] to-transparent pointer-events-none" />
    </section>
  );
}

function AnimatedCounter({ value }: { value: string }) {
  const [displayed, setDisplayed] = useState("0");

  useEffect(() => {
    const numMatch = value.match(/[\d.]+/);
    if (!numMatch) {
      setDisplayed(value);
      return;
    }

    const target = parseFloat(numMatch[0]);
    const prefix = value.slice(0, value.indexOf(numMatch[0]));
    const suffix = value.slice(value.indexOf(numMatch[0]) + numMatch[0].length);
    const isDecimal = numMatch[0].includes(".");
    const duration = 1200;
    const steps = 30;
    const stepTime = duration / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplayed(
        `${prefix}${isDecimal ? current.toFixed(1) : Math.round(current)}${suffix}`
      );
      if (step >= steps) clearInterval(interval);
    }, stepTime);

    return () => clearInterval(interval);
  }, [value]);

  return (
    <p className="text-xl font-medium tabular-nums text-[var(--g1-text)] font-display">
      {displayed}
    </p>
  );
}
