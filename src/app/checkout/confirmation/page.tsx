"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Copy, ShoppingBag } from "lucide-react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import {
  ThermalReceiptPrinter,
  type ReceiptData,
} from "@/components/checkout/thermal-receipt-printer";
import {
  OrderDeliveredAppIcon,
  OrderProcessingAppIcon,
  OrderShippedAppIcon,
} from "@/components/ui/profile-app-icons";
import { CheckoutVerifiedAppIcon } from "@/components/ui/checkout-app-icons";
import { formatPrice } from "@/lib/sample-data";
import { useCartStore } from "@/stores/cart-store";
import { useOrderStore, type OrderItem } from "@/stores/order-store";
import { cn } from "@/lib/utils";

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
  shippingMethod?: "standard" | "express";
  totalMMK: number;
  subtotalUSD?: number;
  subtotalMMK?: number;
  discountUSD?: number;
  discountMMK?: number;
  shippingUSD?: number;
  shippingMMK?: number;
  promoCode?: string;
  customerName?: string;
  dateLabel?: string;
  stampDateLabel?: string;
  items: OrderItem[];
  committed?: boolean;
}

const DEFAULT_FALLBACK_ORDER_ID = "G1-20261204-001";
const emptySubscribe = () => () => { };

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
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [orderSnapshot] = useState<LastOrderPayload | null>(() =>
    readStoredOrder()
  );
  const [copiedId, setCopiedId] = useState(false);

  const clearCart = useCartStore((s) => s.clearCart);
  const submitOrder = useOrderStore((s) => s.submitOrder);
  const getOrderByOrderId = useOrderStore((s) => s.getOrderByOrderId);

  const activeOrder = mounted ? orderSnapshot : null;
  const orderId = activeOrder?.orderId ?? DEFAULT_FALLBACK_ORDER_ID;
  const transactionNo = activeOrder?.transactionNo ?? "";
  const paymentMethod = activeOrder?.paymentMethod ?? "kpay";

  useEffect(() => {
    if (!orderSnapshot || orderSnapshot.committed) return;
    clearCart();
    if (
      !getOrderByOrderId(orderSnapshot.orderId) &&
      orderSnapshot.paymentMethod
    ) {
      submitOrder({
        orderId: orderSnapshot.orderId,
        transactionNo: orderSnapshot.transactionNo,
        paymentMethod: orderSnapshot.paymentMethod,
        paymentMethodName:
          paymentMethodNames[orderSnapshot.paymentMethod] ??
          orderSnapshot.paymentMethod,
        totalMMK: orderSnapshot.totalMMK,
        items: orderSnapshot.items,
      });
    }
    sessionStorage.setItem(
      "g1ass_last_order",
      JSON.stringify({ ...orderSnapshot, committed: true })
    );
  }, [orderSnapshot, clearCart, submitOrder, getOrderByOrderId]);

  const receiptData: ReceiptData = useMemo(() => {
    const methodLabel = paymentMethodNames[paymentMethod] ?? "KPay";
    const deliveryTier =
      activeOrder?.shippingMethod === "express" ? "Express" : "Standard";

    const items =
      activeOrder?.items && activeOrder.items.length > 0
        ? activeOrder.items.map((item) => ({
          title: item.title,
          quantity: item.quantity,
          amountLabel: formatPrice(
            item.price * item.quantity,
            item.currency || "MMK"
          ),
        }))
        : [
          {
            title: "Curated G1ASS Luxury Order",
            quantity: 1,
            amountLabel: formatPrice(activeOrder?.totalMMK ?? 245000, "MMK"),
          },
        ];

    const deliveryFeeText =
      typeof activeOrder?.shippingUSD === "number"
        ? activeOrder.shippingUSD === 0
          ? "FREE"
          : typeof activeOrder?.shippingMMK === "number"
            ? `${formatPrice(activeOrder.shippingMMK, "MMK")} (${formatPrice(activeOrder.shippingUSD, "USD")})`
            : formatPrice(activeOrder.shippingUSD, "USD")
        : "FREE";

    const subtotalText =
      typeof activeOrder?.subtotalMMK === "number"
        ? formatPrice(activeOrder.subtotalMMK, "MMK")
        : typeof activeOrder?.subtotalUSD === "number"
          ? formatPrice(activeOrder.subtotalUSD, "USD")
          : formatPrice(activeOrder?.totalMMK ?? 245000, "MMK");

    const discountText =
      typeof activeOrder?.discountMMK === "number" &&
        activeOrder.discountMMK > 0
        ? `-${formatPrice(activeOrder.discountMMK, "MMK")}`
        : typeof activeOrder?.discountUSD === "number" &&
          activeOrder.discountUSD > 0
          ? `-${formatPrice(activeOrder.discountUSD, "USD")}`
          : undefined;

    return {
      orderId,
      dateLabel: activeOrder?.dateLabel ?? "Preview Copy",
      stampDateLabel: activeOrder?.stampDateLabel ?? "VERIFIED",
      customerName: activeOrder?.customerName ?? "G1ASS Member",
      paymentMethodName: methodLabel,
      transactionNo: transactionNo || undefined,
      totalMMK: activeOrder?.totalMMK ?? 245000,
      subtotalLabel: subtotalText,
      discountLabel: discountText,
      promoCode: activeOrder?.promoCode,
      deliveryFeeLabel: `Delivery Fee (${deliveryTier})`,
      shippingLabel: deliveryFeeText,
      items,
    };
  }, [activeOrder, orderId, paymentMethod, transactionNo]);

  const handleCopyOrderId = () => {
    navigator.clipboard?.writeText(orderId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <>
      <Header />
      <main
        id="main-content"
        className="relative min-h-screen bg-[var(--g1-bg)] pb-28 pt-16 md:pb-14"
      >
        {/* Ambient Chromatic Depth Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#c8a97e]/22 blur-[105px] dark:bg-[#c8a97e]/14" />
          <div className="absolute -right-24 top-32 h-80 w-80 rounded-full bg-sky-300/24 blur-[110px] dark:bg-[#7dd3fc]/12" />
          <div className="absolute bottom-24 left-1/3 h-72 w-72 rounded-full bg-rose-300/15 blur-[110px] dark:bg-[#fa5238]/10" />
        </div>

        <div className="relative z-10 mx-auto max-w-xl px-4 pb-6 pt-6 sm:px-6">
          {/* Page Header */}
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] sm:text-[28px]">
              Order Confirmed
            </h1>
            <p className="mt-1 text-xs font-medium text-[var(--g1-text-muted)]">
              Thank you for shopping with G1ASS Store
            </p>
          </div>

          {/* Animated Thermal Printer + Rolling PAID Receipt */}
          <div className="mb-6">
            <ThermalReceiptPrinter receipt={receiptData} />
          </div>

          {/* Order Reference Summary Card */}
          <section className="ios-liquid-card mb-4 rounded-[24px] p-4 sm:p-5">
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <CheckoutVerifiedAppIcon className="h-10 w-10 shrink-0 shadow-xs" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--g1-text-muted)]">
                    Order Reference
                  </p>
                  <p className="truncate font-mono text-sm font-bold text-[var(--g1-text)]">
                    {orderId}
                  </p>
                  {transactionNo && (
                    <p className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      {paymentMethodNames[paymentMethod] ?? paymentMethod} · Ref:{" "}
                      {transactionNo}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyOrderId}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all active:scale-95",
                  copiedId
                    ? "bg-emerald-600 text-white"
                    : "ios-liquid-glass text-[var(--g1-text)]"
                )}
              >
                <span className="relative z-10 inline-flex items-center gap-1">
                  {copiedId ? <Check size={12} /> : <Copy size={12} />}
                  {copiedId ? "Copied" : "Copy ID"}
                </span>
              </button>
            </div>
          </section>

          {/* What Happens Next Card */}
          <section className="ios-liquid-card mb-6 rounded-[24px] p-4 sm:p-5">
            <div className="relative z-10">
              <h2 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-[var(--g1-text-muted)]">
                What Happens Next
              </h2>
              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <OrderProcessingAppIcon className="h-9 w-9 shrink-0 rounded-[10px] shadow-xs" />
                  <div>
                    <p className="text-xs font-bold text-[var(--g1-text)]">
                      Order Verification &amp; Packing
                    </p>
                    <p className="text-[11px] leading-relaxed text-[var(--g1-text-secondary)]">
                      We confirm your payment and prepare your curated parcel
                      within 24 hours.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <OrderShippedAppIcon className="h-9 w-9 shrink-0 rounded-[10px] shadow-xs" />
                  <div>
                    <p className="text-xs font-bold text-[var(--g1-text)]">
                      International Priority Transit
                    </p>
                    <p className="text-[11px] leading-relaxed text-[var(--g1-text-secondary)]">
                      Dispatched via insured express carriers with live tracking.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <OrderDeliveredAppIcon className="h-9 w-9 shrink-0 rounded-[10px] shadow-xs" />
                  <div>
                    <p className="text-xs font-bold text-[var(--g1-text)]">
                      Doorstep Delivery
                    </p>
                    <p className="text-[11px] leading-relaxed text-[var(--g1-text-secondary)]">
                      Delivered locally straight to your doorstep with updates
                      in Alerts.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => router.push(`/track/${orderId}`)}
              className="ios-liquid-tab-active flex flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-white transition-transform active:scale-[0.98]"
            >
              <span>Track Order</span>
              <ArrowRight size={15} />
            </button>

            <button
              type="button"
              onClick={() => router.push("/search")}
              className="ios-liquid-glass flex flex-1 items-center justify-center rounded-2xl px-5 py-3.5 text-sm font-bold text-[var(--g1-text)] transition-transform active:scale-[0.98]"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                <ShoppingBag size={15} />
                Continue Shopping
              </span>
            </button>
          </div>
        </div>
      </main>
      <MobileBottomNav />
    </>
  );
}
