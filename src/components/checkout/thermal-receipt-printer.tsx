"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, FileText, ImageDown, Printer } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/sample-data";
import {
  buildQrMatrix,
  saveReceiptPhoto,
  type ReceiptData,
  type ReceiptLineItem,
} from "@/lib/receipt-image";

export type { ReceiptData, ReceiptLineItem };

const emptySubscribe = () => () => { };

export function ThermalReceiptPrinter({ receipt }: { receipt: ReceiptData }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [printCycle, setPrintCycle] = useState(1);
  const [phase, setPhase] = useState<"printing" | "printed" | "torn">("printing");
  const [savingPhoto, setSavingPhoto] = useState(false);
  const [savedPhoto, setSavedPhoto] = useState(false);

  const trackingPath = `/track/${encodeURIComponent(receipt.orderId)}`;
  const trackingUrl =
    mounted && typeof window !== "undefined"
      ? `${window.location.origin}${trackingPath}`
      : `https://g1ass-store.vercel.app${trackingPath}`;

  const qrMatrix = useMemo(() => buildQrMatrix(trackingUrl), [trackingUrl]);

  useEffect(() => {
    if (phase !== "printing") return;
    const timer = setTimeout(() => {
      setPhase("printed");
    }, 1550);
    return () => clearTimeout(timer);
  }, [phase, printCycle]);

  const handleReprint = () => {
    setPhase("printing");
    setPrintCycle((c) => c + 1);
  };

  const handleTear = () => {
    setPhase("torn");
  };

  const handleSavePhoto = async () => {
    if (savingPhoto) return;
    setSavingPhoto(true);
    try {
      const outcome = await saveReceiptPhoto(receipt, trackingUrl);
      if (outcome === "saved") {
        setSavedPhoto(true);
        setTimeout(() => setSavedPhoto(false), 2200);
      }
    } finally {
      setSavingPhoto(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Dark Metallic Thermal Printer Head */}
      <div className="relative z-20 w-full max-w-[348px]">
        <div
          className={cn(
            "relative h-14 w-full overflow-hidden rounded-[18px] border border-white/15",
            "bg-gradient-to-b from-[#232b3b] via-[#10151f] to-[#07090e]",
            "shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.28)]"
          )}
        >
          {/* Specular Top Rim */}
          <div className="mx-auto mt-1 h-1.5 w-[78%] rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent blur-[0.5px]" />

          {/* LED Status Dot */}
          <div className="absolute right-4 top-3 flex items-center gap-1.5">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors duration-300",
                phase === "printing"
                  ? "animate-pulse bg-amber-400 shadow-[0_0_8px_#fbbf24]"
                  : "bg-emerald-400 shadow-[0_0_8px_#34d399]"
              )}
            />
          </div>

          {/* Paper Output Slot Crease */}
          <div className="absolute inset-x-3 bottom-2.5 h-1.5 rounded-full bg-black/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.12)]" />
        </div>
      </div>

      {/* Clipped Printer Feed Viewport */}
      <div className="relative z-10 -mt-2 w-full max-w-[318px] overflow-hidden px-1 pb-6">
        <AnimatePresence mode="wait">
          {phase !== "torn" && (
            <motion.div
              key={printCycle}
              initial={{ y: "-105%", opacity: 0.96 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{
                y: 85,
                rotate: 3.5,
                opacity: 0,
                transition: { duration: 0.42, ease: "easeIn" },
              }}
              transition={{
                duration: 1.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Authentic Thermal Paper Sheet */}
              <div className="relative bg-[#fcfcfa] text-[#111827] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.32)]">
                {/* Top Printer Lip Shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-black/22 via-black/6 to-transparent"
                />

                <div className="px-5 pb-5 pt-5">
                  {/* Brand Header */}
                  <div className="flex items-start justify-between gap-2 border-b border-dashed border-zinc-300 pb-3">
                    <div>
                      <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#09090b]">
                        G1ASS STORE
                      </p>
                      <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                        Digital Order Receipt
                      </p>
                    </div>
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#09090b] text-[10px] font-black tracking-tighter text-[#dfc5a4]">
                      G1
                    </div>
                  </div>

                  {/* Customer + Payment Row */}
                  <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase text-zinc-600">
                    <span className="truncate">
                      CUSTOMER: {receipt.customerName}
                    </span>
                    <span className="shrink-0">
                      {receipt.paymentMethodName}
                      {receipt.transactionNo
                        ? ` · ${receipt.transactionNo}`
                        : ""}
                    </span>
                  </div>

                  {/* Amount Hero + Animated PAID Stamp */}
                  <div className="relative mt-2.5 border-b border-dashed border-zinc-300 pb-3.5">
                    <p
                      suppressHydrationWarning
                      className="text-2xl font-extrabold tracking-tight tabular-nums text-[#09090b]"
                    >
                      {formatPrice(receipt.totalMMK, "MMK")}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-wide text-zinc-500">
                      {receipt.dateLabel} · Order Confirmed
                    </p>

                    {/* Stamped PAID Badge */}
                    <motion.div
                      initial={{ scale: 2.1, opacity: 0, rotate: -18 }}
                      animate={{ scale: 1, opacity: 1, rotate: -10 }}
                      transition={{
                        delay: 1.25,
                        type: "spring",
                        stiffness: 380,
                        damping: 20,
                      }}
                      className="pointer-events-none absolute right-0 top-0 rounded-md border-[1.5px] border-dashed border-[#dc2626] bg-white/80 px-2.5 py-1 text-center shadow-[0_2px_6px_rgba(220,38,38,0.12)]"
                    >
                      <p className="font-mono text-[13px] font-black leading-none tracking-[0.14em] text-[#dc2626]">
                        PAID
                      </p>
                      <p className="mt-0.5 font-mono text-[7.5px] font-bold tracking-wider text-[#dc2626]">
                        {receipt.stampDateLabel}
                      </p>
                    </motion.div>
                  </div>

                  {/* Line Items */}
                  <div className="mt-3 space-y-1.5 border-b border-dashed border-zinc-300 pb-3 font-mono text-[10.5px]">
                    {receipt.items.slice(0, 5).map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start justify-between gap-2"
                      >
                        <span className="min-w-0 flex-1 truncate font-medium text-zinc-800">
                          {item.quantity}X {item.title}
                        </span>
                        <span
                          suppressHydrationWarning
                          className="shrink-0 tabular-nums text-zinc-700"
                        >
                          {item.amountLabel}
                        </span>
                      </div>
                    ))}
                    {receipt.items.length > 5 && (
                      <p className="text-[9.5px] text-zinc-500">
                        + {receipt.items.length - 5} more item(s)
                      </p>
                    )}
                  </div>

                  {/* Totals Breakdown */}
                  <div className="mt-2.5 space-y-1 border-b border-dashed border-zinc-300 pb-2.5 font-mono text-[10px]">
                    {receipt.subtotalLabel && (
                      <div className="flex justify-between text-zinc-600">
                        <span>Subtotal</span>
                        <span
                          suppressHydrationWarning
                          className="tabular-nums"
                        >
                          {receipt.subtotalLabel}
                        </span>
                      </div>
                    )}
                    {receipt.discountLabel && (
                      <div className="flex justify-between font-semibold text-[#dc2626]">
                        <span>
                          Discount
                          {receipt.promoCode ? ` (${receipt.promoCode})` : ""}
                        </span>
                        <span
                          suppressHydrationWarning
                          className="tabular-nums"
                        >
                          {receipt.discountLabel}
                        </span>
                      </div>
                    )}
                    {receipt.shippingLabel && (
                      <div className="flex justify-between gap-2 text-zinc-600">
                        <span>{receipt.deliveryFeeLabel ?? "Delivery Fee"}</span>
                        <span
                          suppressHydrationWarning
                          className={cn(
                            "shrink-0 tabular-nums font-medium",
                            receipt.shippingLabel.startsWith("FREE") &&
                            "text-emerald-700"
                          )}
                        >
                          {receipt.shippingLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-between font-mono text-xs font-extrabold text-[#09090b]">
                    <span>GRAND TOTAL</span>
                    <span
                      suppressHydrationWarning
                      className="tabular-nums"
                    >
                      {formatPrice(receipt.totalMMK, "MMK")}
                    </span>
                  </div>

                  {/* Footer Thank You + Real Scannable QR Code */}
                  <p className="mt-4 text-center font-mono text-[9px] font-medium uppercase tracking-wider text-zinc-500">
                    Thank you for shopping with G1ASS Store!
                  </p>

                  <div className="mt-3 flex flex-col items-center">
                    <Link
                      href={trackingPath}
                      className="rounded-xl border border-zinc-200 bg-white p-2.5 shadow-xs transition-transform hover:scale-[1.03]"
                      title={`Track order ${receipt.orderId}`}
                    >
                      <svg
                        viewBox={`0 0 ${qrMatrix.size} ${qrMatrix.size}`}
                        className="h-24 w-24"
                        role="img"
                        aria-label={`QR code to track order ${receipt.orderId}`}
                        shapeRendering="crispEdges"
                      >
                        <rect
                          width={qrMatrix.size}
                          height={qrMatrix.size}
                          fill="#ffffff"
                        />
                        <path d={qrMatrix.path} fill="#111827" />
                      </svg>
                    </Link>
                    <span className="mt-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-zinc-500">
                      Scan to track · {receipt.orderId}
                    </span>
                  </div>
                </div>

                {/* Serrated Zig-Zag Torn Bottom Edge */}
                <svg
                  viewBox="0 0 320 12"
                  preserveAspectRatio="none"
                  className="block h-2.5 w-full translate-y-[9px]"
                  aria-hidden="true"
                >
                  <path
                    d="M0,0 L8,11 L16,0 L24,11 L32,0 L40,11 L48,0 L56,11 L64,0 L72,11 L80,0 L88,11 L96,0 L104,11 L112,0 L120,11 L128,0 L136,11 L144,0 L152,11 L160,0 L168,11 L176,0 L184,11 L192,0 L200,11 L208,0 L216,11 L224,0 L232,11 L240,0 L248,11 L256,0 L264,11 L272,0 L280,11 L288,0 L296,11 L304,0 L312,11 L320,0 Z"
                    fill="#fcfcfa"
                  />
                </svg>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Status Caption */}
      <div className="mt-1 text-center">
        <h2 className="text-base font-bold tracking-tight text-[var(--g1-text)]">
          {phase === "printing"
            ? "Printing Receipt..."
            : phase === "torn"
              ? "Receipt Torn & Saved"
              : "Payment Successful"}
        </h2>
        <p className="mt-0.5 text-xs text-[var(--g1-text-muted)]">
          {phase === "printing"
            ? "Generating your verified thermal copy"
            : phase === "torn"
              ? "Ready to print a fresh copy anytime."
              : "Your order receipt rolled out cleanly!"}
        </p>
      </div>

      {/* Printer Controls */}
      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleSavePhoto}
          disabled={savingPhoto}
          className={cn(
            "inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold text-white transition-all active:scale-95 disabled:opacity-70",
            savedPhoto
              ? "bg-emerald-600 shadow-[0_4px_12px_rgba(5,150,105,0.28)]"
              : "ios-liquid-tab-active"
          )}
        >
          <span className="relative z-10 inline-flex items-center gap-1.5">
            {savedPhoto ? (
              <Check size={13} />
            ) : (
              <ImageDown size={13} />
            )}
            {savingPhoto
              ? "Saving..."
              : savedPhoto
                ? "Photo saved"
                : "Save photo"}
          </span>
        </button>

        <button
          type="button"
          onClick={handleReprint}
          className="ios-liquid-glass inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--g1-text)] transition-transform active:scale-95"
        >
          <span className="relative z-10 inline-flex items-center gap-1.5">
            <Printer size={13} />
            {phase === "torn"
              ? "Print receipt"
              : phase === "printing"
                ? "Printing..."
                : "Re-print receipt"}
          </span>
        </button>

        {phase !== "torn" && (
          <button
            type="button"
            onClick={handleTear}
            className="ios-liquid-glass inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--g1-text-secondary)] transition-transform active:scale-95"
          >
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <FileText size={13} />
              Tear receipt
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
