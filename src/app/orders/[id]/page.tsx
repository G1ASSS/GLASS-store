"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Package,
  Check,
  Truck,
  Building2,
  MapPin,
  Clock,
  Copy,
  Phone,
  ShoppingBag,
} from "lucide-react";
import { use, useEffect, useState } from "react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { Button } from "@/components/ui/button";
import { useOrderStore } from "@/stores/order-store";
import type { Order, OrderStatus } from "@/types/order";

const sampleOrder: Order = {
  id: "G1-20260115-001",
  userId: "user_001",
  items: [
    {
      productId: "g1_001",
      title: "Obsidian Pro Wireless Headphones",
      image: "/products/headphones-1.jpg",
      quantity: 1,
      unitPrice: 245000,
      total: 245000,
    },
    {
      productId: "g1_002",
      title: "Crystal Glass Ultra Smartwatch",
      image: "/products/watch-1.jpg",
      quantity: 1,
      unitPrice: 890000,
      total: 890000,
    },
  ],
  subtotal: 1135000,
  shippingCost: 0,
  total: 1135000,
  currency: "MMK",
  status: "shipped_local",
  paymentMethod: "KBZ Pay",
  paymentStatus: "paid",
  shippingAddress: {
    fullName: "Aung Ko Ko",
    phone: "+95 9123 456 789",
    addressLine1: "123 Pyay Road, Kamayut Township",
    city: "Yangon",
    country: "Myanmar",
    postalCode: "11041",
  },
  tracking: [
    {
      status: "pending",
      location: "System",
      description: "Order placed successfully",
      timestamp: "2026-01-15T10:30:00Z",
    },
    {
      status: "confirmed",
      location: "G1ASS HQ",
      description: "Payment confirmed via KBZ Pay",
      timestamp: "2026-01-15T10:32:00Z",
    },
    {
      status: "processing",
      location: "Partner Warehouse, Tokyo",
      description: "Items picked and packed",
      timestamp: "2026-01-16T08:00:00Z",
    },
    {
      status: "shipped_international",
      location: "Narita Airport, Japan",
      description: "Shipped via DHL Express",
      timestamp: "2026-01-17T14:20:00Z",
    },
    {
      status: "at_warehouse",
      location: "G1ASS Warehouse, Yangon",
      description: "Arrived at local warehouse, customs cleared",
      timestamp: "2026-01-20T09:15:00Z",
    },
    {
      status: "shipped_local",
      location: "Yangon Distribution Center",
      description: "Out for local delivery via Flash Express",
      timestamp: "2026-01-21T07:30:00Z",
    },
  ],
  createdAt: "2026-01-15T10:30:00Z",
  updatedAt: "2026-01-21T07:30:00Z",
};

const statusConfig: Record<
  OrderStatus,
  { label: string; icon: React.ComponentType<{ size?: number; className?: string }>; color: string }
> = {
  pending: { label: "Order Placed", icon: Clock, color: "text-yellow-400" },
  confirmed: { label: "Confirmed", icon: Check, color: "text-green-400" },
  processing: { label: "Processing", icon: Package, color: "text-blue-400" },
  shipped_international: { label: "International Shipping", icon: Truck, color: "text-purple-400" },
  at_warehouse: { label: "At Local Warehouse", icon: Building2, color: "text-cyan-400" },
  shipped_local: { label: "Local Delivery", icon: Truck, color: "text-orange-400" },
  out_for_delivery: { label: "Out for Delivery", icon: MapPin, color: "text-amber-400" },
  delivered: { label: "Delivered", icon: Check, color: "text-green-400" },
  cancelled: { label: "Cancelled", icon: Clock, color: "text-red-400" },
  refunded: { label: "Refunded", icon: Clock, color: "text-red-400" },
};

const trackingOrder: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped_international",
  "at_warehouse",
  "shipped_local",
  "out_for_delivery",
  "delivered",
];

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const storeOrder = useOrderStore((s) => s.getOrderByOrderId(id));
  const [fetchedOrder, setFetchedOrder] = useState<Order | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/orders/${encodeURIComponent(id)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.order) return;
        const db = data.order as {
          id: string;
          userId: string;
          subtotal: number | string;
          shippingCost: number | string;
          total: number | string;
          currency: string;
          status: OrderStatus;
          paymentMethod: string;
          paymentStatus: Order["paymentStatus"];
          createdAt: string;
          updatedAt: string;
          items?: Array<{ productId: string; title: string; image: string; quantity: number; unitPrice: number | string; total: number | string }>;
          trackingEvents?: Array<{ status: string; note?: string | null; timestamp: string }>;
          shippingAddress?: Order["shippingAddress"] | null;
        };
        setFetchedOrder({
          id: db.id,
          userId: db.userId,
          items: (db.items ?? []).map((it) => ({
            productId: it.productId,
            title: it.title,
            image: it.image,
            quantity: it.quantity,
            unitPrice: Number(it.unitPrice) || 0,
            total: Number(it.total) || 0,
          })),
          subtotal: Number(db.subtotal) || 0,
          shippingCost: Number(db.shippingCost) || 0,
          total: Number(db.total) || 0,
          currency: db.currency,
          status: db.status,
          paymentMethod: db.paymentMethod,
          paymentStatus: db.paymentStatus,
          shippingAddress: db.shippingAddress ?? sampleOrder.shippingAddress,
          tracking: (db.trackingEvents ?? []).map((ev) => ({
            status: (ev.status as OrderStatus) ?? "pending",
            location: "G1ASS Logistics",
            description: ev.note ?? "Order update",
            timestamp: ev.timestamp,
          })),
          createdAt: db.createdAt,
          updatedAt: db.updatedAt,
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [id]);

  const order: Order = fetchedOrder
    ? fetchedOrder
    : storeOrder
    ? {
        ...sampleOrder,
        id: storeOrder.orderId,
        status: (storeOrder.orderStatus as OrderStatus) ?? "pending",
        paymentMethod: storeOrder.paymentMethodName,
        paymentStatus: storeOrder.status === "confirmed" ? "paid" : "pending",
        total: storeOrder.totalMMK,
        subtotal: storeOrder.totalMMK,
        shippingCost: 0,
        currency: "MMK",
        items: storeOrder.items.map((it) => ({
          productId: it.productId,
          title: it.title,
          image: "",
          quantity: it.quantity,
          unitPrice: it.price,
          total: it.price * it.quantity,
        })),
        tracking: storeOrder.trackingEvents.map((ev) => ({
          status: (storeOrder.orderStatus as OrderStatus) ?? "pending",
          location: ev.location ?? "Online",
          description: ev.description,
          timestamp: ev.timestamp,
        })),
        createdAt: storeOrder.submittedAt,
        updatedAt: storeOrder.submittedAt,
      }
    : { ...sampleOrder, id };

  const currentStepIndex = trackingOrder.indexOf(order.status);

  const formatDate = (ts: string) => {
    const d = new Date(ts);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatPrice = (n: number) =>
    `${n.toLocaleString()} ${order.currency}`;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16">
        <div className="mx-auto max-w-3xl px-4 py-6 md:px-8 md:py-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => history.back()}
              className="mb-4 flex items-center gap-2 text-sm text-[var(--g1-icon)] transition-colors hover:text-[var(--g1-text)]"
            >
              <ArrowLeft size={16} />
              Back to Orders
            </button>

            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-xl font-bold tracking-tight text-[var(--g1-text)] md:text-2xl">
                  Order #{order.id}
                </h1>
                <p className="mt-1 text-xs text-[var(--g1-text-faint)]">
                  Placed on {formatDate(order.createdAt)}
                </p>
              </div>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider",
                  statusConfig[order.status].color,
                  "bg-current/10"
                )}
                style={{
                  backgroundColor: `color-mix(in srgb, currentColor 10%, transparent)`,
                }}
              >
                {statusConfig[order.status].label}
              </span>
            </div>
          </motion.div>

          {/* Tracking Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
          >
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
              Tracking Timeline
            </h2>

            <div className="relative">
              {order.tracking.map((step, i) => {
                const config = statusConfig[step.status];
                const Icon = config.icon;
                const isLast = i === order.tracking.length - 1;
                const isCurrent = step.status === order.status;

                return (
                  <div key={i} className="relative flex gap-4 pb-6 last:pb-0">
                    {/* Vertical line */}
                    {!isLast && (
                      <div className="absolute left-[15px] top-8 h-[calc(100%-16px)] w-px bg-[var(--g1-border)]" />
                    )}

                    {/* Icon */}
                    <div
                      className={cn(
                        "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                        isCurrent
                          ? "border-[#c8a97e]/30 bg-[#c8a97e]/10"
                          : "border-[var(--g1-border)] bg-[var(--g1-card-bg)]"
                      )}
                    >
                      <Icon
                        size={14}
                        className={isCurrent ? "text-[#c8a97e]" : config.color}
                      />
                      {isCurrent && (
                        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--g1-card-bg)] bg-[#c8a97e]" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-0.5">
                      <p
                        className={cn(
                          "text-xs font-semibold",
                          isCurrent
                            ? "text-[#c8a97e]"
                            : "text-[var(--g1-text-secondary)]"
                        )}
                      >
                        {config.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--g1-text-subtle)]">
                        {step.description}
                      </p>
                      <div className="mt-1 flex items-center gap-3 text-[10px] text-[var(--g1-text-faint)]">
                        <span>{step.location}</span>
                        <span>·</span>
                        <span>{formatDate(step.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="mt-5 flex items-center gap-1">
              {trackingOrder.slice(0, -2).map((s, i) => (
                <div
                  key={s}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    i <= currentStepIndex
                      ? "bg-[#c8a97e]"
                      : "bg-[var(--g1-badge-bg)]"
                  )}
                />
              ))}
            </div>
          </motion.div>

          {/* Order Items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-8 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
          >
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
              Items ({order.items.length})
            </h2>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center gap-3 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-3"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-white/[0.04] to-transparent">
                    <span className="text-[8px] font-bold text-[var(--g1-text-ghost)]">
                      G1
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <a
                      href={`/product/${item.productId}`}
                      className="block text-xs font-medium text-[var(--g1-text-secondary)] line-clamp-1 hover:text-[#c8a97e] transition-colors"
                    >
                      {item.title}
                    </a>
                    <p className="text-[10px] text-[var(--g1-text-faint)]">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[var(--g1-text)]">
                    {formatPrice(item.total)}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Order Summary + Shipping */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
            >
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
                Order Summary
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-[var(--g1-text-subtle)]">
                  <span>Subtotal</span>
                  <span>{formatPrice(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[var(--g1-text-subtle)]">
                  <span>Shipping</span>
                  <span className={order.shippingCost === 0 ? "text-green-400" : ""}>
                    {order.shippingCost === 0 ? "Free" : formatPrice(order.shippingCost)}
                  </span>
                </div>
                <div className="border-t border-[var(--g1-border)] pt-2">
                  <div className="flex justify-between font-semibold text-[var(--g1-text)]">
                    <span>Total</span>
                    <span>{formatPrice(order.total)}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 text-[10px] text-[var(--g1-text-faint)]">
                  <span>Payment</span>
                  <span className="flex items-center gap-1">
                    <Check size={10} className="text-green-400" />
                    {order.paymentMethod}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Shipping Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
            >
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
                Shipping Address
              </h2>
              <div className="space-y-1.5 text-xs text-[var(--g1-text-subtle)]">
                <p className="font-semibold text-[var(--g1-text)]">
                  {order.shippingAddress.fullName}
                </p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && (
                  <p>{order.shippingAddress.addressLine2}</p>
                )}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.country}
                  {order.shippingAddress.postalCode &&
                    ` ${order.shippingAddress.postalCode}`}
                </p>
                <p className="flex items-center gap-1.5 pt-1 text-[var(--g1-text-faint)]">
                  <Phone size={10} />
                  {order.shippingAddress.phone}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              variant="primary"
              className="flex-1"
              onClick={() => {
                navigator.clipboard.writeText(order.id);
              }}
            >
              <Copy size={14} />
              Copy Order ID
            </Button>
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => (window.location.href = "/help")}
            >
              Need Help?
            </Button>
            <Button
              variant="glass"
              className="flex-1"
              onClick={() => (window.location.href = "/search")}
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
