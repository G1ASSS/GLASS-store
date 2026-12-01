"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Hash,
  CheckCircle2,
  XCircle,
  Clock,
  Smartphone,
  CreditCard,
  BadgeCheck,
  AlertTriangle,
  RefreshCw,
  Eye,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useOrderStore, type PendingOrder } from "@/stores/order-store";
import { getCategoryGradient } from "@/lib/category-gradients";
import { formatPrice } from "@/lib/sample-data";

const paymentMethodNames: Record<string, string> = {
  kpay: "KPay",
  ayapay: "AYA Pay",
  uabpay: "UAB Pay",
  truemoney: "True Money",
  wave: "WavePay",
  cbpay: "CB Pay",
  stripe: "Credit / Debit Card",
  paypal: "PayPal",
};

const MOBILE_WALLET_METHODS = ["kpay", "ayapay", "uabpay", "truemoney", "wave", "cbpay"];

const statusConfig = {
  pending_verification: {
    label: "Pending Review",
    icon: Clock,
    classes: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  },
  confirmed: {
    label: "Confirmed",
    icon: BadgeCheck,
    classes: "text-green-400 bg-green-400/10 border-green-400/20",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    classes: "text-red-400 bg-red-400/10 border-red-400/20",
  },
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatMMK(n: number) {
  return `${n.toLocaleString()} MMK`;
}

export function AdminPaymentVerification() {
  const storeOrders = useOrderStore((s) => s.orders);
  const confirmOrder = useOrderStore((s) => s.confirmOrder);
  const rejectOrder = useOrderStore((s) => s.rejectOrder);

  const [dbOrders, setDbOrders] = useState<PendingOrder[]>([]);
  const [filter, setFilter] = useState<"all" | "pending_verification" | "confirmed" | "rejected">("pending_verification");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/orders?scope=all&limit=50")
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
          user?: { name?: string | null; email?: string | null };
          items?: Array<{ productId: string; title: string; quantity: number; unitPrice: number | string }>;
          transactions?: Array<{ providerRef?: string | null }>;
        }>).map((o) => ({
          id: o.id,
          orderId: o.id,
          transactionNo: o.transactions?.[0]?.providerRef ?? "",
          paymentMethod: o.paymentMethod,
          paymentMethodName: paymentMethodNames[o.paymentMethod] ?? o.paymentMethod,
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
          trackingEvents: [],
          customerName: o.user?.name ?? undefined,
          customerEmail: o.user?.email ?? undefined,
        }));
        setDbOrders(mapped);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const orders = [
    ...dbOrders,
    ...storeOrders.filter((so) => !dbOrders.some((db) => db.orderId === so.orderId)),
  ];

  const filtered = orders.filter((o) =>
    filter === "all" ? true : o.status === filter
  );

  const pendingCount = orders.filter((o) => o.status === "pending_verification").length;

  const handleConfirm = async (order: PendingOrder) => {
    setConfirmingId(order.orderId);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(order.orderId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentStatus: "paid" }),
      });
      if (res.ok) {
        setDbOrders((prev) =>
          prev.map((o) =>
            o.orderId === order.orderId
              ? { ...o, status: "confirmed", confirmedAt: new Date().toISOString() }
              : o
          )
        );
      }
    } catch {
      // ignore if local-only order
    } finally {
      confirmOrder(order.orderId);
      setConfirmingId(null);
    }
  };

  const handleReject = async (order: PendingOrder) => {
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(order.orderId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentStatus: "failed" }),
      });
      if (res.ok) {
        setDbOrders((prev) =>
          prev.map((o) =>
            o.orderId === order.orderId
              ? {
                  ...o,
                  status: "rejected",
                  rejectedAt: new Date().toISOString(),
                  rejectionReason: rejectReason || "Transaction could not be verified.",
                }
              : o
          )
        );
      }
    } catch {
      // ignore if local-only order
    }
    rejectOrder(order.orderId, rejectReason || undefined);
    setRejectingId(null);
    setRejectReason("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[var(--g1-text)]">Payment Verification</h2>
          <p className="text-xs text-[var(--g1-text-subtle)]">
            Review and confirm transaction numbers submitted by customers
          </p>
        </div>
        {pendingCount > 0 && (
          <div className="flex items-center gap-2 rounded-xl border border-yellow-400/20 bg-yellow-400/10 px-4 py-2">
            <Clock size={14} className="text-yellow-400" />
            <span className="text-sm font-bold text-yellow-400">{pendingCount} Pending</span>
          </div>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-1">
        {(["pending_verification", "confirmed", "rejected", "all"] as const).map((f) => {
          const count = f === "all" ? orders.length : orders.filter((o) => o.status === f).length;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "flex-1 rounded-xl px-3 py-2 text-xs font-medium transition-all",
                filter === f
                  ? "bg-[#c8a97e] text-[#09090b]"
                  : "text-[var(--g1-text-subtle)] hover:text-[var(--g1-text)]"
              )}
            >
              {f === "pending_verification" ? "Pending" : f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
              {count > 0 && (
                <span className={cn(
                  "ml-1.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold",
                  filter === f ? "bg-black/20 text-white" : "bg-[var(--g1-badge-bg)] text-[var(--g1-text-faint)]"
                )}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] py-16"
        >
          {filter === "pending_verification" ? (
            <>
              <CheckCircle2 size={40} className="mb-3 text-green-400/40" />
              <p className="text-sm font-semibold text-[var(--g1-text)]">All caught up!</p>
              <p className="mt-1 text-xs text-[var(--g1-text-subtle)]">No pending payments to verify</p>
            </>
          ) : (
            <>
              <RefreshCw size={36} className="mb-3 text-[var(--g1-text-ghost)]" />
              <p className="text-sm font-semibold text-[var(--g1-text)]">No orders found</p>
              <p className="mt-1 text-xs text-[var(--g1-text-subtle)]">Orders submitted by customers will appear here</p>
            </>
          )}
        </motion.div>
      )}

      {/* Order cards */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((order) => {
            const status = statusConfig[order.status];
            const StatusIcon = status.icon;
            const isMobile = MOBILE_WALLET_METHODS.includes(order.paymentMethod);
            const isExpanded = expandedId === order.id;
            const isConfirming = confirmingId === order.orderId;
            const isRejectOpen = rejectingId === order.id;

            return (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-[var(--g1-card-bg)] transition-all",
                  order.status === "pending_verification"
                    ? "border-yellow-400/20"
                    : order.status === "confirmed"
                    ? "border-green-400/10"
                    : "border-red-400/10"
                )}
              >
                {/* Main row */}
                <div className="flex items-center gap-4 p-4">
                  {/* Payment icon */}
                  <div className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                    order.status === "pending_verification"
                      ? "border-yellow-400/20 bg-yellow-400/10"
                      : order.status === "confirmed"
                      ? "border-green-400/20 bg-green-400/10"
                      : "border-red-400/20 bg-red-400/10"
                  )}>
                    {isMobile
                      ? <Smartphone size={18} className={order.status === "pending_verification" ? "text-yellow-400" : order.status === "confirmed" ? "text-green-400" : "text-red-400"} />
                      : <CreditCard size={18} className={order.status === "pending_verification" ? "text-yellow-400" : order.status === "confirmed" ? "text-green-400" : "text-red-400"} />
                    }
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-sm font-bold text-[var(--g1-text)]">
                        {order.orderId}
                      </span>
                      <span className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide",
                        status.classes
                      )}>
                        <StatusIcon size={9} />
                        {status.label}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-3 text-[11px] text-[var(--g1-text-subtle)]">
                      <span>{paymentMethodNames[order.paymentMethod] ?? order.paymentMethod}</span>
                      <span className="text-[var(--g1-text-ghost)]">·</span>
                      <span className="font-semibold text-[var(--g1-text)]">{formatMMK(order.totalMMK)}</span>
                      <span className="text-[var(--g1-text-ghost)]">·</span>
                      <span>{formatDate(order.submittedAt)}</span>
                    </div>
                  </div>

                  {/* Action buttons for pending */}
                  {order.status === "pending_verification" && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : order.id)}
                        className="flex items-center gap-1.5 rounded-lg border border-[var(--g1-border)] px-3 py-2 text-xs font-medium text-[var(--g1-text-subtle)] transition-all hover:bg-[var(--g1-badge-bg)]"
                      >
                        <Eye size={13} />
                        {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      </button>
                      <button
                        onClick={() => handleConfirm(order)}
                        disabled={isConfirming}
                        className="flex items-center gap-1.5 rounded-lg bg-green-500/10 px-3 py-2 text-xs font-bold text-green-400 transition-all hover:bg-green-500/20 disabled:opacity-60"
                      >
                        {isConfirming ? (
                          <RefreshCw size={13} className="animate-spin" />
                        ) : (
                          <CheckCircle2 size={13} />
                        )}
                        {isConfirming ? "Confirming…" : "Confirm"}
                      </button>
                      <button
                        onClick={() => setRejectingId(isRejectOpen ? null : order.id)}
                        className="flex items-center gap-1.5 rounded-lg bg-red-500/10 px-3 py-2 text-xs font-bold text-red-400 transition-all hover:bg-red-500/20"
                      >
                        <XCircle size={13} />
                        Reject
                      </button>
                    </div>
                  )}

                  {/* Confirmed/Rejected timestamps */}
                  {order.status === "confirmed" && order.confirmedAt && (
                    <div className="shrink-0 text-right">
                      <p className="text-[10px] text-[var(--g1-text-faint)]">Confirmed</p>
                      <p className="text-[11px] font-medium text-green-400">{formatDate(order.confirmedAt)}</p>
                    </div>
                  )}
                  {order.status === "rejected" && order.rejectedAt && (
                    <div className="shrink-0 text-right">
                      <p className="text-[10px] text-[var(--g1-text-faint)]">Rejected</p>
                      <p className="text-[11px] font-medium text-red-400">{formatDate(order.rejectedAt)}</p>
                    </div>
                  )}
                </div>

                {/* Expanded: Products + Transaction No. detail */}
                <AnimatePresence>
                  {(isExpanded || order.status !== "pending_verification") && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-[var(--g1-border)] bg-[var(--g1-input-bg)]"
                    >
                      {/* Ordered items */}
                      {order.items && order.items.length > 0 && (
                        <div className="border-b border-[var(--g1-border)] px-5 py-4">
                          <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
                            Ordered Products ({order.items.length})
                          </p>
                          <div className="space-y-2.5">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex items-center gap-3">
                                <div className={cn(
                                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br",
                                  getCategoryGradient(item.category)
                                )}>
                                  <span className="text-[8px] font-bold text-white/60">G1</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="truncate text-xs font-semibold text-[var(--g1-text)]">
                                    {item.title}
                                  </p>
                                  <p className="text-[10px] text-[var(--g1-text-subtle)]">
                                    {item.brand} · {item.category}
                                  </p>
                                </div>
                                <div className="shrink-0 text-right">
                                  <p className="text-xs font-bold text-[var(--g1-text)]">
                                    {formatPrice(item.price * item.quantity, item.currency)}
                                  </p>
                                  <p className="text-[10px] text-[var(--g1-text-faint)]">
                                    qty {item.quantity}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="mt-3 flex justify-between border-t border-[var(--g1-border)] pt-3">
                            <span className="text-xs text-[var(--g1-text-subtle)]">Total</span>
                            <span className="text-sm font-bold text-[#c8a97e]">
                              {formatMMK(order.totalMMK)}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Transaction No. */}
                      {order.transactionNo && (
                        <div className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <Hash size={14} className="shrink-0 text-[#c8a97e]" />
                            <div>
                              <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--g1-text-faint)]">
                                Transaction Number (submitted by customer)
                              </p>
                              <p className="mt-0.5 font-mono text-sm font-bold text-[var(--g1-text)]">
                                {order.transactionNo}
                              </p>
                            </div>
                          </div>
                          {order.status === "rejected" && order.rejectionReason && (
                            <div className="mt-3 flex items-start gap-2 rounded-xl border border-red-500/10 bg-red-500/[0.04] px-3 py-2.5">
                              <AlertTriangle size={13} className="mt-0.5 shrink-0 text-red-400" />
                              <p className="text-[11px] text-red-400">{order.rejectionReason}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Reject reason input */}
                <AnimatePresence>
                  {isRejectOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-red-500/10 bg-red-500/[0.03] px-5 py-4"
                    >
                      <p className="mb-2 text-xs font-semibold text-red-400">
                        Rejection reason (optional — sent to customer)
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={rejectReason}
                          onChange={(e) => setRejectReason(e.target.value)}
                          placeholder="e.g. Transaction number not found in our records"
                          className="flex-1 rounded-xl border border-red-500/20 bg-[var(--g1-input-bg)] px-3 py-2.5 text-xs text-[var(--g1-text)] placeholder-[var(--g1-text-faint)] outline-none focus:border-red-500/40"
                        />
                        <button
                          onClick={() => handleReject(order)}
                          className="rounded-xl bg-red-500/15 px-4 py-2 text-xs font-bold text-red-400 transition-all hover:bg-red-500/25"
                        >
                          Confirm Reject
                        </button>
                        <button
                          onClick={() => { setRejectingId(null); setRejectReason(""); }}
                          className="rounded-xl border border-[var(--g1-border)] px-3 py-2 text-xs text-[var(--g1-text-subtle)] transition-all hover:bg-[var(--g1-badge-bg)]"
                        >
                          Cancel
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
