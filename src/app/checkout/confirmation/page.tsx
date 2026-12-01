"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Package,
  ArrowRight,
  Copy,
  Truck,
  ShoppingBag,
  Hash,
  BadgeCheck,
  Smartphone,
} from "lucide-react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { useOrderStore, type OrderItem } from "@/stores/order-store";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const paymentMethodNames: Record<string, string> = {
  kpay: "KPay",
  ayapay: "AYA Pay",
  uabpay: "UAB Pay",
  truemoney: "True Money",
};

interface LastOrderPayload {
  orderId: string;
  transactionNo: string;
  paymentMethod: string;
  totalMMK: number;
  items: OrderItem[];
  committed?: boolean;
}

function readStoredOrder(): LastOrderPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem("g1ass_last_order");
    if (!raw) return null;
    return JSON.parse(raw) as LastOrderPayload;
  } catch {
    return null;
  }
}

export default function OrderConfirmationPage() {
  const router = useRouter();
  const [orderSnapshot] = useState<LastOrderPayload | null>(() => readStoredOrder());
  const [fallbackId] = useState(
    () => `G1-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-001`
  );
  const [copied, setCopied] = useState(false);
  const [txnCopied, setTxnCopied] = useState(false);

  const clearCart = useCartStore((s) => s.clearCart);
  const submitOrder = useOrderStore((s) => s.submitOrder);
  const getOrderByOrderId = useOrderStore((s) => s.getOrderByOrderId);

  const orderId = orderSnapshot?.orderId ?? fallbackId;
  const transactionNo = orderSnapshot?.transactionNo ?? "";
  const paymentMethod = orderSnapshot?.paymentMethod ?? "";

  useEffect(() => {
    if (!orderSnapshot || orderSnapshot.committed) return;
    clearCart();
    if (!getOrderByOrderId(orderSnapshot.orderId) && orderSnapshot.paymentMethod) {
      submitOrder({
        orderId: orderSnapshot.orderId,
        transactionNo: orderSnapshot.transactionNo,
        paymentMethod: orderSnapshot.paymentMethod,
        paymentMethodName:
          paymentMethodNames[orderSnapshot.paymentMethod] ?? orderSnapshot.paymentMethod,
        totalMMK: orderSnapshot.totalMMK,
        items: orderSnapshot.items,
      });
    }
    sessionStorage.setItem(
      "g1ass_last_order",
      JSON.stringify({ ...orderSnapshot, committed: true })
    );
  }, [orderSnapshot, clearCart, submitOrder, getOrderByOrderId]);

  const handleCopy = () => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyTxn = () => {
    navigator.clipboard.writeText(transactionNo);
    setTxnCopied(true);
    setTimeout(() => setTxnCopied(false), 2000);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-lg px-4 py-10 md:px-8 md:py-20">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2,
            }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-green-500/10"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
              <CheckCircle2 size={40} className="text-green-400" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8 text-center"
          >
            <h1 className="mb-2 text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
              Order Confirmed!
            </h1>
            <p className="text-sm text-[var(--g1-text-faint)]">
              Thank you for your purchase. Your order is being processed.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-6 overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]"
          >
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="mb-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
                  Order ID
                </p>
                <span className="font-mono text-sm font-bold text-[#c8a97e]">
                  {orderId}
                </span>
              </div>
              <button
                onClick={handleCopy}
                className={cn(
                  "flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[10px] font-medium transition-all",
                  copied
                    ? "bg-green-500/10 text-green-400"
                    : "bg-[var(--g1-badge-bg)] text-[var(--g1-text-faint)] hover:text-[var(--g1-text)]"
                )}
              >
                <Copy size={10} />
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            {paymentMethod && (
              <div className="flex items-center gap-3 border-t border-[var(--g1-border)] px-5 py-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--g1-badge-bg)]">
                  <Smartphone size={14} className="text-[var(--g1-text-subtle)]" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--g1-text-faint)]">
                    Payment Method
                  </p>
                  <p className="text-xs font-semibold text-[var(--g1-text-secondary)]">
                    {paymentMethodNames[paymentMethod] ?? paymentMethod}
                  </p>
                </div>
              </div>
            )}

            {transactionNo && (
              <div className="flex items-center gap-3 border-t border-green-500/10 bg-green-500/[0.04] px-5 py-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-500/10">
                  <Hash size={14} className="text-green-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[10px] uppercase tracking-wider text-green-400/70">
                      Transaction No.
                    </p>
                    <span className="flex items-center gap-0.5 rounded-full bg-green-500/15 px-1.5 py-0.5">
                      <BadgeCheck size={9} className="text-green-400" />
                      <span className="text-[8px] font-bold uppercase tracking-wide text-green-400">
                        Received
                      </span>
                    </span>
                  </div>
                  <p className="font-mono text-sm font-bold text-[var(--g1-text)] truncate">
                    {transactionNo}
                  </p>
                </div>
                <button
                  onClick={handleCopyTxn}
                  className={cn(
                    "shrink-0 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[10px] font-medium transition-all",
                    txnCopied
                      ? "bg-green-500/10 text-green-400"
                      : "bg-[var(--g1-badge-bg)] text-[var(--g1-text-faint)] hover:text-[var(--g1-text)]"
                  )}
                >
                  <Copy size={10} />
                  {txnCopied ? "Copied!" : "Copy"}
                </button>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-8 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
          >
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
              What happens next?
            </h2>
            <div className="space-y-4">
              {[
                {
                  icon: Package,
                  title: "Order Processing",
                  desc: "We'll confirm your items and prepare them for shipment within 24 hours.",
                },
                {
                  icon: Truck,
                  title: "International Shipping",
                  desc: "Your order will be shipped via premium carriers with full tracking.",
                },
                {
                  icon: CheckCircle2,
                  title: "Local Delivery",
                  desc: "Once cleared through customs, we'll deliver to your door within 1-2 days.",
                },
              ].map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={i} className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)]">
                      <Icon size={15} className="text-[#c8a97e]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--g1-text-secondary)]">
                        {step.title}
                      </p>
                      <p className="text-[11px] leading-relaxed text-[var(--g1-text-faint)]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mb-8 text-center text-[11px] text-[var(--g1-text-faint)]"
          >
            A confirmation email has been sent to your registered email address.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col gap-3"
          >
            <Button
              variant="primary"
              className="w-full"
              onClick={() => router.push(`/track/${orderId}`)}
            >
              Track Order
              <ArrowRight size={14} />
            </Button>
            <Button
              variant="glass"
              className="w-full"
              onClick={() => router.push("/search")}
            >
              <ShoppingBag size={14} />
              Continue Shopping
            </Button>
          </motion.div>
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}
