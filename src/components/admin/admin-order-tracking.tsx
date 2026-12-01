"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Calendar,
  Plus,
  Edit2,
  Trash2,
  Save,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useOrderStore, type PendingOrder, type OrderStatus, type TrackingEvent } from "@/stores/order-store";
import { formatPrice } from "@/lib/sample-data";
import { getCategoryGradient } from "@/lib/category-gradients";

const orderStatusConfig: Record<OrderStatus, { label: string; icon: typeof Package; color: string }> = {
  pending: { label: "Pending", icon: Clock, color: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20" },
  confirmed: { label: "Confirmed", icon: CheckCircle2, color: "text-blue-500 bg-blue-500/10 border-blue-500/20" },
  processing: { label: "Processing", icon: Package, color: "text-purple-500 bg-purple-500/10 border-purple-500/20" },
  shipped: { label: "Shipped", icon: Truck, color: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20" },
  out_for_delivery: { label: "Out for Delivery", icon: Truck, color: "text-orange-500 bg-orange-500/10 border-orange-500/20" },
  delivered: { label: "Delivered", icon: CheckCircle2, color: "text-green-500 bg-green-500/10 border-green-500/20" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "text-red-500 bg-red-500/10 border-red-500/20" },
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AdminOrderTrackingModal({
  order,
  onClose,
}: {
  order: PendingOrder;
  onClose: () => void;
}) {
  const updateOrderStatus = useOrderStore((s) => s.updateOrderStatus);
  const addTrackingEvent = useOrderStore((s) => s.addTrackingEvent);
  const updateTrackingEvent = useOrderStore((s) => s.updateTrackingEvent);

  const [showAddEvent, setShowAddEvent] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    location: "",
    timestamp: new Date().toISOString().slice(0, 16),
    completed: true,
    active: false,
  });

  const handleStatusChange = (newStatus: OrderStatus) => {
    updateOrderStatus(order.orderId, newStatus);
    
    // Auto-add tracking event for status changes
    const statusEventMap: Record<OrderStatus, { title: string; description: string }> = {
      pending: { title: "Order Pending", description: "Order is awaiting confirmation" },
      confirmed: { title: "Order Confirmed", description: "Payment verified and order confirmed" },
      processing: { title: "Processing", description: "Order is being prepared for shipment" },
      shipped: { title: "Shipped", description: "Package has been shipped" },
      out_for_delivery: { title: "Out for Delivery", description: "Package is out for delivery" },
      delivered: { title: "Delivered", description: "Package delivered successfully" },
      cancelled: { title: "Order Cancelled", description: "Order has been cancelled" },
    };

    const eventData = statusEventMap[newStatus];
    if (eventData) {
      addTrackingEvent(order.orderId, {
        ...eventData,
        timestamp: new Date().toISOString(),
        location: "System Update",
        completed: true,
        active: newStatus !== "delivered" && newStatus !== "cancelled",
      });
    }
  };

  const handleAddEvent = () => {
    if (!newEvent.title.trim()) return;
    addTrackingEvent(order.orderId, {
      ...newEvent,
      timestamp: new Date(newEvent.timestamp).toISOString(),
    });
    setNewEvent({
      title: "",
      description: "",
      location: "",
      timestamp: new Date().toISOString().slice(0, 16),
      completed: true,
      active: false,
    });
    setShowAddEvent(false);
  };

  const handleUpdateEvent = (eventId: string, updates: Partial<TrackingEvent>) => {
    updateTrackingEvent(order.orderId, eventId, updates);
    setEditingEventId(null);
  };

  const currentStatus = orderStatusConfig[order.orderStatus];
  const StatusIcon = currentStatus.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-bg)] shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-6 py-4 backdrop-blur-xl">
          <div>
            <h2 className="text-lg font-bold text-[var(--g1-text)]">Order Tracking Management</h2>
            <p className="mt-0.5 font-mono text-sm text-[var(--g1-text-subtle)]">{order.orderId}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-[var(--g1-text-subtle)] transition-colors hover:bg-[var(--g1-badge-bg)] hover:text-[var(--g1-text)]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="max-h-[calc(90vh-5rem)] overflow-y-auto p-6">
          {/* Order Info */}
          <div className="mb-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
                Customer
              </p>
              <p className="text-sm font-semibold text-[var(--g1-text)]">
                {order.customerName ?? "Guest"}
              </p>
              <p className="text-xs text-[var(--g1-text-subtle)]">
                {order.customerEmail ?? "No email"}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
                Order Total
              </p>
              <p className="text-lg font-bold text-[#c8a97e]">
                {formatPrice(order.totalMMK ?? 0, "MMK")}
              </p>
              <p className="text-xs text-[var(--g1-text-subtle)]">
                {order.items?.length ?? 0} {(order.items?.length ?? 0) === 1 ? "item" : "items"}
              </p>
            </div>
          </div>

          {/* Current Status */}
          <div className="mb-6 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
              Current Status
            </p>
            <div className="mb-4 flex items-center gap-3">
              <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl border", currentStatus.color)}>
                <StatusIcon size={20} />
              </div>
              <div>
                <p className="font-semibold text-[var(--g1-text)]">{currentStatus.label}</p>
                <p className="text-xs text-[var(--g1-text-subtle)]">
                  Last updated: {formatDate(order.submittedAt)}
                </p>
              </div>
            </div>

            <p className="mb-2 text-xs font-semibold text-[var(--g1-text-subtle)]">Update Status:</p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(orderStatusConfig) as OrderStatus[]).map((status) => {
                const config = orderStatusConfig[status];
                const Icon = config.icon;
                const isActive = order.orderStatus === status;
                return (
                  <button
                    key={status}
                    onClick={() => handleStatusChange(status)}
                    disabled={isActive}
                    className={cn(
                      "flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-all",
                      isActive
                        ? config.color
                        : "border-[var(--g1-border)] bg-[var(--g1-card-bg)] text-[var(--g1-text-subtle)] hover:border-[var(--g1-border-hover)] hover:bg-[var(--g1-badge-bg)]"
                    )}
                  >
                    <Icon size={13} />
                    {config.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tracking Timeline */}
          <div className="mb-6 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
                Tracking Timeline ({order.trackingEvents.length})
              </p>
              <button
                onClick={() => setShowAddEvent(!showAddEvent)}
                className="flex items-center gap-1 rounded-lg bg-[#c8a97e]/10 px-3 py-1.5 text-xs font-semibold text-[#c8a97e] transition-all hover:bg-[#c8a97e]/20"
              >
                <Plus size={13} />
                Add Event
              </button>
            </div>

            {/* Add Event Form */}
            <AnimatePresence>
              {showAddEvent && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4 overflow-hidden rounded-xl border border-[#c8a97e]/20 bg-[#c8a97e]/[0.04] p-4"
                >
                  <p className="mb-3 text-xs font-semibold text-[#c8a97e]">New Tracking Event</p>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Event title (e.g. Package arrived at facility)"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                      className="w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2 text-sm text-[var(--g1-text)] outline-none focus:border-[#c8a97e]/40"
                    />
                    <input
                      type="text"
                      placeholder="Description"
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                      className="w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2 text-sm text-[var(--g1-text)] outline-none focus:border-[#c8a97e]/40"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Location (optional)"
                        value={newEvent.location}
                        onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                        className="w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2 text-sm text-[var(--g1-text)] outline-none focus:border-[#c8a97e]/40"
                      />
                      <input
                        type="datetime-local"
                        value={newEvent.timestamp}
                        onChange={(e) => setNewEvent({ ...newEvent, timestamp: e.target.value })}
                        className="w-full rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-3 py-2 text-sm text-[var(--g1-text)] outline-none focus:border-[#c8a97e]/40"
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-xs text-[var(--g1-text-subtle)]">
                        <input
                          type="checkbox"
                          checked={newEvent.completed}
                          onChange={(e) => setNewEvent({ ...newEvent, completed: e.target.checked })}
                          className="rounded"
                        />
                        Completed
                      </label>
                      <label className="flex items-center gap-2 text-xs text-[var(--g1-text-subtle)]">
                        <input
                          type="checkbox"
                          checked={newEvent.active}
                          onChange={(e) => setNewEvent({ ...newEvent, active: e.target.checked })}
                          className="rounded"
                        />
                        Active (current step)
                      </label>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleAddEvent}
                        className="flex items-center gap-1 rounded-lg bg-[#c8a97e] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#b89870]"
                      >
                        <Save size={13} />
                        Add Event
                      </button>
                      <button
                        onClick={() => setShowAddEvent(false)}
                        className="rounded-lg border border-[var(--g1-border)] px-4 py-2 text-xs text-[var(--g1-text-subtle)] transition-all hover:bg-[var(--g1-badge-bg)]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Timeline */}
            <div className="relative space-y-4">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-[var(--g1-border)]" />
              {order.trackingEvents.map((event, i) => (
                <div key={event.id} className="relative flex gap-4">
                  <div
                    className={cn(
                      "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2",
                      event.completed
                        ? "border-[#c8a97e] bg-[#c8a97e]"
                        : event.active
                        ? "border-[#c8a97e] bg-[var(--g1-card-bg)]"
                        : "border-[var(--g1-border)] bg-[var(--g1-card-bg)]"
                    )}
                  >
                    {event.completed ? (
                      <CheckCircle2 size={18} className="text-white" />
                    ) : event.active ? (
                      <Clock size={18} className="text-[#c8a97e]" />
                    ) : (
                      <div className="h-3 w-3 rounded-full bg-[var(--g1-border)]" />
                    )}
                  </div>

                  <div className="flex-1 pb-4">
                    <div className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-3">
                      <div className="mb-1 flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-[var(--g1-text)]">{event.title}</h4>
                        <div className="flex shrink-0 gap-1">
                          {event.active && (
                            <span className="rounded-full bg-[#c8a97e]/10 px-2 py-0.5 text-[9px] font-bold text-[#c8a97e]">
                              CURRENT
                            </span>
                          )}
                          <button
                            onClick={() => handleUpdateEvent(event.id, { completed: !event.completed })}
                            className="rounded p-1 text-[var(--g1-text-faint)] transition-colors hover:bg-[var(--g1-badge-bg)] hover:text-[var(--g1-text)]"
                            title="Toggle completed"
                          >
                            <CheckCircle2 size={12} />
                          </button>
                          <button
                            onClick={() => handleUpdateEvent(event.id, { active: !event.active })}
                            className="rounded p-1 text-[var(--g1-text-faint)] transition-colors hover:bg-[var(--g1-badge-bg)] hover:text-[var(--g1-text)]"
                            title="Toggle active"
                          >
                            <Clock size={12} />
                          </button>
                        </div>
                      </div>
                      <p className="mb-2 text-xs text-[var(--g1-text-subtle)]">{event.description}</p>
                      <div className="flex items-center gap-3 text-[10px] text-[var(--g1-text-faint)]">
                        <span className="flex items-center gap-1">
                          <Calendar size={10} />
                          {formatDate(event.timestamp)}
                        </span>
                        {event.location && (
                          <span className="flex items-center gap-1">
                            <MapPin size={10} />
                            {event.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Items */}
          {(order.items ?? []).length > 0 && (
            <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--g1-text-faint)]">
                Order Items ({order.items?.length ?? 0})
              </p>
              <div className="space-y-2">
                {(order.items ?? []).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-3">
                    <div className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br",
                      getCategoryGradient(item.category)
                    )}>
                      <span className="text-[8px] font-bold text-white/60">G1</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-xs font-semibold text-[var(--g1-text)]">{item.title}</p>
                      <p className="text-[10px] text-[var(--g1-text-subtle)]">
                        {item.brand} · qty {item.quantity}
                      </p>
                    </div>
                    <p className="shrink-0 text-xs font-bold text-[var(--g1-text)]">
                      {formatPrice(item.price * item.quantity, item.currency)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
