"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/navigation/header";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  MapPin,
  Calendar,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useOrderStore } from "@/stores/order-store";

interface TrackingStep {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  location?: string;
  completed: boolean;
  active: boolean;
}

const sampleTracking: TrackingStep[] = [
  {
    id: "1",
    title: "Order Placed",
    description: "Your order has been confirmed",
    timestamp: "Mar 14, 2026 10:30 AM",
    location: "Online",
    completed: true,
    active: false,
  },
  {
    id: "2",
    title: "Processing",
    description: "Your order is being prepared",
    timestamp: "Mar 14, 2026 2:15 PM",
    location: "Warehouse - Yangon",
    completed: true,
    active: false,
  },
  {
    id: "3",
    title: "Shipped",
    description: "Package is on the way",
    timestamp: "Mar 15, 2026 9:00 AM",
    location: "Distribution Center",
    completed: true,
    active: true,
  },
  {
    id: "4",
    title: "Out for Delivery",
    description: "Package is out for delivery",
    timestamp: "Estimated: Mar 16, 2026",
    location: "Local Courier",
    completed: false,
    active: false,
  },
  {
    id: "5",
    title: "Delivered",
    description: "Package delivered successfully",
    timestamp: "Pending",
    completed: false,
    active: false,
  },
];

const orderStatusLabels: Record<string, string> = {
  pending: "Pending Verification",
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

export default function TrackOrderPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = use(params);
  const getOrderByOrderId = useOrderStore((s) => s.getOrderByOrderId);
  const realOrder = getOrderByOrderId(orderId);
  const tracking = realOrder?.trackingEvents?.length
    ? realOrder.trackingEvents.map((e) => ({
        id: e.id,
        title: e.title,
        description: e.description,
        timestamp: new Date(e.timestamp).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" }),
        location: e.location,
        completed: e.completed,
        active: e.active,
      }))
    : sampleTracking;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--g1-bg)] pt-16 pb-24 md:pb-8">
        <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
          {/* Back Button */}
          <button
            onClick={() => history.back()}
            className="mb-6 flex items-center gap-2 text-sm text-[var(--g1-text-subtle)] transition-colors hover:text-[var(--g1-text)]"
          >
            <ArrowLeft size={16} />
            Back to Orders
          </button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="mb-2 text-3xl font-bold text-[var(--g1-text)]">
              Track Your Order
            </h1>
            <p className="text-sm text-[var(--g1-text-subtle)]">
              Order ID: <span className="font-mono text-[var(--g1-text)]">{orderId}</span>
            </p>
          </motion.div>

          {/* Order Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6"
          >
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c8a97e]/10">
                  <Package size={20} className="text-[#c8a97e]" />
                </div>
                <div>
                  <div className="text-xs text-[var(--g1-text-subtle)]">Status</div>
                  <div className="font-semibold text-[var(--g1-text)]">
                    {realOrder ? (orderStatusLabels[realOrder.orderStatus] ?? realOrder.orderStatus) : "In Transit"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                  <Calendar size={20} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-xs text-[var(--g1-text-subtle)]">
                    {realOrder ? "Order Date" : "Estimated Delivery"}
                  </div>
                  <div className="font-semibold text-[var(--g1-text)]">
                    {realOrder
                      ? new Date(realOrder.submittedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                      : "Mar 16, 2026"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
                  <Truck size={20} className="text-green-400" />
                </div>
                <div>
                  <div className="text-xs text-[var(--g1-text-subtle)]">
                    {realOrder ? "Payment" : "Carrier"}
                  </div>
                  <div className="font-semibold text-[var(--g1-text)] capitalize">
                    {realOrder ? realOrder.paymentMethodName : "Express Delivery"}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tracking Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6"
          >
            <h2 className="mb-6 text-lg font-semibold text-[var(--g1-text)]">
              Tracking History
            </h2>

            <div className="relative space-y-6">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-[var(--g1-border)]" />

              {tracking.map((step, i) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="relative flex gap-4"
                >
                  {/* Icon */}
                  <div
                    className={cn(
                      "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                      step.completed
                        ? "border-[#c8a97e] bg-[#c8a97e]"
                        : step.active
                        ? "border-[#c8a97e] bg-[var(--g1-card-bg)]"
                        : "border-[var(--g1-border)] bg-[var(--g1-card-bg)]"
                    )}
                  >
                    {step.completed ? (
                      <CheckCircle size={20} className="text-white" />
                    ) : step.active ? (
                      <Clock size={20} className="text-[#c8a97e]" />
                    ) : (
                      <div className="h-3 w-3 rounded-full bg-[var(--g1-border)]" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-6">
                    <div className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4">
                      <div className="mb-1 flex items-start justify-between gap-4">
                        <h3
                          className={cn(
                            "font-semibold",
                            step.completed || step.active
                              ? "text-[var(--g1-text)]"
                              : "text-[var(--g1-text-subtle)]"
                          )}
                        >
                          {step.title}
                        </h3>
                        {step.active && (
                          <span className="shrink-0 rounded-full bg-[#c8a97e]/10 px-2 py-0.5 text-xs font-semibold text-[#c8a97e]">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mb-2 text-sm text-[var(--g1-text-subtle)]">
                        {step.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-[var(--g1-text-faint)]">
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {step.timestamp}
                        </span>
                        {step.location && (
                          <span className="flex items-center gap-1">
                            <MapPin size={12} />
                            {step.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Help Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-8 rounded-2xl border border-[var(--g1-border)] bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6 text-center"
          >
            <h3 className="mb-2 text-lg font-semibold text-[var(--g1-text)]">
              Need Help?
            </h3>
            <p className="mb-4 text-sm text-[var(--g1-text-subtle)]">
              Contact our support team if you have any questions about your order
            </p>
            <button className="rounded-xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-6 py-2.5 text-sm font-medium text-[var(--g1-text)] transition-all hover:bg-[var(--g1-badge-bg)]">
              Contact Support
            </button>
          </motion.div>
        </div>
      </main>
      <MobileBottomNav />
    </>
  );
}
