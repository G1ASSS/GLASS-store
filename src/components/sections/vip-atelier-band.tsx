"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Crown, ShieldCheck, Truck } from "lucide-react";

export function VipAtelierBand() {
  return (
    <section className="relative py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-[#c8a97e]/25 bg-[#0b0b0e] px-6 py-10 shadow-[0_24px_70px_-16px_rgba(0,0,0,0.45)] sm:px-10 md:py-14"
        >
          {/* Architectural stone + glass background */}
          <Image
            src="/images/hero-showcase.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-right opacity-45"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/85 to-[#09090b]/35" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c8a97e]/35 bg-[#c8a97e]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#dfc5a4] backdrop-blur-xl">
                <Crown size={13} />
                G1ASS Private Client
              </div>

              <h2 className="font-display text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
                Priority Global Sourcing &{" "}
                <span className="italic text-[#dfc5a4]">VIP Privileges</span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
                Unlock early access to limited international drops, complimentary
                express shipping thresholds, dedicated customs handling, and personalized
                AI wardrobe curation.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/vip"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-tr from-[#c8a97e] to-[#e6cfa8] px-6 text-sm font-semibold text-[#09090b] shadow-[0_10px_28px_rgba(200,169,126,0.3)] transition-all hover:-translate-y-0.5"
                >
                  Explore VIP Lounge
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/orders"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-6 text-sm font-medium text-white backdrop-blur-xl transition-all hover:border-[#c8a97e]/45 hover:bg-white/[0.14]"
                >
                  Track an Order
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-2xl">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#c8a97e]/20 text-[#dfc5a4]">
                    <Truck size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Seamless Door-to-Door Dispatch
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/65">
                      Insured air freight from Tokyo, Paris, and Seoul with live milestone updates.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-2xl">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#c8a97e]/20 text-[#dfc5a4]">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Guaranteed Authenticity & Pre-Orders
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/65">
                      Multi-point provenance verification on every luxury accessory, beauty bottle, and timepiece.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
