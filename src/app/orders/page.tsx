"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  ChevronRight,
  ArrowLeft,
  Warehouse,
  Plane,
  ShoppingBag,
  Calendar,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { useOrderStore, type PendingOrder } from "@/stores/order-store";
import type { OrderStatus } from "@/types/order";

interface SampleOrder {
  id: string;
  date: string;
  total: string;
  status: OrderStatus;
  itemCount: number;
  firstItemTitle: string;
}

const sampleOrders: SampleOrder[] = [
  {
    id: "G1-20260315-001",
    date: "Mar 15, 2026",
    total: "1,135,000 MMK",
    status: "shipped_international",
    itemCount: 2,
    firstItemTitle: "Crystal Glass Ultra Smartwatch",
  },
  {
    id: "G1-20260310-002",
    date: "Mar 10, 2026",
    total: "245,000 MMK",
    status: "delivered",
    itemCount: 1,
    firstItemTitle: "Obsidian Pro Wireless Headphones",
  },
  {
    id: "G1-20260305-003",
    date: "Mar 5, 2026",
    total: "560,000 MMK",
    status: "processing",
    itemCount: 1,
    firstItemTitle: "Midnight Leather Tote Bag",
  },
];

const trackingSteps = [
  { status: "confirmed", label: "Order Confirmed", icon: CheckCircle2, time: "Mar 15, 10:30 AM" },
  { status: "processing", label: "Processing", icon: Package, time: "Mar 15, 2:15 PM" },
  { status: "shipped_international", label: "Shipped International", icon: Plane, time: "Mar 16, 8:00 AM" },
  { status: "at_warehouse", label: "At Local Warehouse", icon: Warehouse, time: "Pending" },
  { status: "shipped_local", label: "Out for Local Delivery", icon: Truck, time: "Pending" },
  { status: "delivered", label: "Delivered", icon: MapPin, time: "Pending" },
];

const statusColors: Record<string, string> = {
  pending: "text-yellow-400 bg-yellow-400/10",
  confirmed: "text-blue-400 bg-blue-400/10",
  processing: "text-purple-400 bg-purple-400/10",
  shipped: "text-cyan-400 bg-cyan-400/10",
  shipped_international: "text-cyan-400 bg-cyan-400/10",
  at_warehouse: "text-orange-400 bg-orange-400/10",
  shipped_local: "text-cyan-400 bg-cyan-400/10",
  out_for_delivery: "text-emerald-400 bg-emerald-400/10",
  delivered: "text-green-400 bg-green-400/10",
  cancelled: "text-red-400 bg-red-400/10",
  refunded: "text-zinc-400 bg-zinc-400/10",
};

const statusLabels: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  shipped_international: "In Transit (International)",
  at_warehouse: "At Warehouse",
  shipped_local: "Shipping Locally",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

export default function OrdersPage() {
  const storeOrders = useOrderStore((s) => s.orders);
  const { data: session } = useSession();
  const [dbOrders, setDbOrders] = useState<PendingOrder[]>([]);

  useEffect(() => {
    if (!session?.user?.id) return;
    let active = true;
    fetch("/api/orders")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.orders) return;
        const mapped: PendingOrder[] = (data.orders as Array<{
          id: string;
          paymentMethod: string;
          paymentStatus: string;
          status: string;
          total: number | string;
          createdAt: string;
          items?: Array<{ productId: string; title: string; quantity: number; unitPrice: number | string }>;
          trackingEvents?: Array<{ id: string; status: string; note?: string | null; timestamp: string }>;
          transactions?: Array<{ providerRef?: string | null }>;
        }>).map((o) => ({
          id: o.id,
          orderId: o.id,
          transactionNo: o.transactions?.[0]?.providerRef ?? "",
          paymentMethod: o.paymentMethod,
          paymentMethodName: o.paymentMethod,
          totalMMK: Number(o.total) || 0,
          items: (o.items ?? []).map((it) => ({
            productId: it.productId,
            title: it.title,
            brand: "",
            category: "",
            quantity: it.quantity,
            price: Number(it.unitPrice) || 0,
            currency: "USD",
          })),
          submittedAt: o.createdAt,
          status:
            o.paymentStatus === "paid"
              ? "confirmed"
              : o.paymentStatus === "failed"
              ? "rejected"
              : "pending_verification",
          orderStatus: (o.status as PendingOrder["orderStatus"]) ?? "pending",
          trackingEvents: (o.trackingEvents ?? []).map((te, idx, arr) => ({
            id: te.id,
            title: statusLabels[te.status] ?? te.status,
            description: te.note ?? "",
            timestamp: te.timestamp,
            completed: true,
            active: idx === arr.length - 1,
          })),
        }));
        setDbOrders(mapped);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [session?.user?.id]);

  const combinedOrders = [
    ...dbOrders,
    ...storeOrders.filter((so) => !dbOrders.some((db) => db.orderId === so.orderId)),
  ];

  const hasRealOrders = combinedOrders.length > 0;
  const latestOrder = hasRealOrders ? combinedOrders[0] : null;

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
              Back
            </button>
            <h1 className="text-2xl font-bold tracking-tight text-[var(--g1-text)] md:text-3xl">
              My Orders
            </h1>
            <p className="mt-1 text-sm text-[var(--g1-text-faint)]">
              {hasRealOrders
                ? `${combinedOrders.length} order${combinedOrders.length !== 1 ? "s" : ""} placed`
                : "Track and manage your orders"}
            </p>
          </motion.div>

          {/* Real orders from store / DB */}
          {hasRealOrders ? (
            <div className="space-y-4">
              {combinedOrders.map((order, i) => {
                const statusLabel = statusLabels[order.orderStatus] ?? order.orderStatus;
                const statusColor = statusColors[order.orderStatus] ?? "text-gray-400 bg-gray-400/10";
                const latestEvent = order.trackingEvents?.[order.trackingEvents.length - 1];
                return (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 transition-all hover:border-[var(--g1-border-hover)] md:p-5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] text-[var(--g1-text-faint)]">{order.orderId}</p>
                        <p className="mt-1 text-sm font-medium text-[var(--g1-text-secondary)] line-clamp-1">
                          {order.items?.[0]?.title ?? `Order · ${order.items?.length ?? 0} items`}
                        </p>
                        {(order.items?.length ?? 0) > 1 && (
                          <p className="text-[11px] text-[var(--g1-text-faint)]">
                            +{(order.items?.length ?? 1) - 1} more item{(order.items?.length ?? 1) > 2 ? "s" : ""}
                          </p>
                        )}
                      </div>
                      <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold", statusColor)}>
                        {statusLabel}
                      </span>
                    </div>
                    {latestEvent && (
                      <p className="mt-2 text-[11px] text-[var(--g1-text-faint)] line-clamp-1">
                        {latestEvent.title} — {latestEvent.location ?? ""}
                      </p>
                    )}
                    <div className="mt-4 flex items-center justify-between border-t border-[var(--g1-border)] pt-3">
                      <div className="flex gap-4">
                        <div>
                          <p className="text-[10px] text-[var(--g1-text-ghost)]">
                            <Calendar size={9} className="mr-1 inline" />
                            Date
                          </p>
                          <p className="text-xs text-[var(--g1-text-muted)]">
                            {new Date(order.submittedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[var(--g1-text-ghost)]">
                            <Package size={9} className="mr-1 inline" />
                            Total
                          </p>
                          <p className="text-xs font-semibold text-[var(--g1-text)]">
                            {(order.totalMMK ?? 0).toLocaleString()} MMK
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[var(--g1-text-ghost)]">
                            Payment
                          </p>
                          <p className="text-xs text-[var(--g1-text-muted)] capitalize">
                            {order.paymentMethodName}
                          </p>
                        </div>
                      </div>
                      <a
                        href={`/track/${order.orderId}`}
                        className="flex items-center gap-1 text-xs text-[#c8a97e] transition-colors hover:text-[#dfc5a4]"
                      >
                        Track <ChevronRight size={14} />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <>
              {/* Sample orders (demo fallback) */}
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-[#c8a97e]/60" />
                <p className="text-xs text-[var(--g1-text-faint)]">
                  Showing demo orders. Place an order to see real tracking.
                </p>
              </div>
              <div className="space-y-4">
                {sampleOrders.map((order, i) => (
                  <OrderCard key={order.id} order={order} index={i} />
                ))}
              </div>
            </>
          )}

          {/* Live Tracking Timeline — latest real order */}
          {latestOrder && latestOrder.trackingEvents && latestOrder.trackingEvents.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10"
            >
              <h2 className="mb-6 text-lg font-bold text-[var(--g1-text)]">
                Live Tracking — {latestOrder.orderId}
              </h2>
              <div className="rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-2xl">
                <div className="relative">
                  {latestOrder.trackingEvents.map((event, i) => (
                    <div key={event.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-xl border transition-all",
                            event.completed
                              ? "border-[#c8a97e]/30 bg-[#c8a97e]/10 text-[#c8a97e]"
                              : event.active
                              ? "border-[#c8a97e]/20 bg-[var(--g1-card-bg)] text-[#c8a97e]"
                              : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text-faint)]"
                          )}
                        >
                          {event.completed ? <CheckCircle2 size={18} /> : event.active ? <Clock size={18} /> : <Package size={18} />}
                        </div>
                        {i < latestOrder.trackingEvents.length - 1 && (
                          <div
                            className={cn(
                              "my-1 w-px flex-1 min-h-[32px]",
                              event.completed ? "bg-[#c8a97e]/30" : "bg-[var(--g1-border)]"
                            )}
                          />
                        )}
                      </div>
                      <div className="pb-6">
                        <p className={cn(
                          "text-sm font-medium",
                          event.completed || event.active ? "text-[var(--g1-text)]" : "text-[var(--g1-text-faint)]"
                        )}>
                          {event.title}
                          {event.active && (
                            <span className="ml-2 inline-flex h-2 w-2 animate-pulse rounded-full bg-[#c8a97e]" />
                          )}
                        </p>
                        <p className="text-[11px] text-[var(--g1-text-faint)]">{
                          new Date(event.timestamp).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
                        }</p>
                        {event.location && (
                          <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[var(--g1-text-ghost)]">
                            <MapPin size={10} />{event.location}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Demo tracking (no real orders) */}
          {!hasRealOrders && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10"
            >
              <h2 className="mb-6 text-lg font-bold text-[var(--g1-text)]">
                Live Tracking — {sampleOrders[0].id}
              </h2>
              <div className="rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-2xl">
                <div className="relative">
                  {trackingSteps.map((step, i) => {
                    const Icon = step.icon;
                    const currentIndex = 2;
                    const isCompleted = i <= currentIndex;
                    const isCurrent = i === currentIndex;
                    return (
                      <div key={step.status} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-xl border transition-all",
                            isCompleted ? "border-[#c8a97e]/30 bg-[#c8a97e]/10 text-[#c8a97e]" : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text-faint)]"
                          )}>
                            <Icon size={18} />
                          </div>
                          {i < trackingSteps.length - 1 && (
                            <div className={cn("my-1 w-px flex-1 min-h-[32px]", i < currentIndex ? "bg-[#c8a97e]/30" : "bg-[var(--g1-border)]")} />
                          )}
                        </div>
                        <div className="pb-6">
                          <p className={cn("text-sm font-medium", isCompleted ? "text-[var(--g1-text)]" : "text-[var(--g1-text-faint)]") }>
                            {step.label}
                            {isCurrent && <span className="ml-2 inline-flex h-2 w-2 animate-pulse rounded-full bg-[#c8a97e]" />}
                          </p>
                          <p className="text-[11px] text-[var(--g1-text-faint)]">{step.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* Empty state CTA */}
          {hasRealOrders === false && storeOrders.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-8 text-center"
            >
              <ShoppingBag size={36} className="text-[var(--g1-text-ghost)]" />
              <p className="text-sm font-semibold text-[var(--g1-text)]">No orders yet</p>
              <p className="text-xs text-[var(--g1-text-faint)]">Browse our catalog and place your first order</p>
              <a href="/search" className="mt-2 rounded-xl bg-[#c8a97e] px-6 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#b89870]">
                Shop Now
              </a>
            </motion.div>
          )}
        </div>

        <div className="h-24 md:hidden" />
      </main>
      <MobileBottomNav />
    </>
  );
}

function OrderCard({ order, index }: { order: SampleOrder; index: number }) {
  const colorClass = statusColors[order.status] ?? "text-white/40 bg-white/5";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 transition-all hover:border-[var(--g1-border-hover)] md:p-5"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-mono text-[var(--g1-text-faint)]">{order.id}</p>
          <p className="mt-1 text-sm font-medium text-[var(--g1-text-secondary)]">
            {order.firstItemTitle}
          </p>
          {order.itemCount > 1 && (
            <p className="text-[11px] text-[var(--g1-text-faint)]">
              +{order.itemCount - 1} more item
              {order.itemCount > 2 ? "s" : ""}
            </p>
          )}
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold",
            colorClass
          )}
        >
          {statusLabels[order.status] ?? order.status}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--g1-border)] pt-3">
        <div className="flex gap-6">
          <div>
            <p className="text-[10px] text-[var(--g1-text-ghost)]">Date</p>
            <p className="text-xs text-[var(--g1-text-muted)]">{order.date}</p>
          </div>
          <div>
            <p className="text-[10px] text-[var(--g1-text-ghost)]">Total</p>
            <p className="text-xs font-semibold text-[var(--g1-text)]">{order.total}</p>
          </div>
        </div>
        <a
          href={`/orders/${order.id}`}
          className="flex items-center gap-1 text-xs text-[#c8a97e] transition-colors hover:text-[#dfc5a4]"
        >
          Track <ChevronRight size={14} />
        </a>
      </div>
    </motion.div>
  );
}
