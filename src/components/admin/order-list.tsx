"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Truck, CheckCircle2, Clock, Eye, XCircle } from "lucide-react";
import { formatPrice } from "@/lib/sample-data";
import { useOrderStore, type PendingOrder } from "@/stores/order-store";
import { AdminOrderTrackingModal } from "./admin-order-tracking";

const statusConfig = {
  pending: { label: "Pending", icon: Clock, color: "text-yellow-500 bg-yellow-500/10" },
  confirmed: { label: "Confirmed", icon: CheckCircle2, color: "text-blue-500 bg-blue-500/10" },
  processing: { label: "Processing", icon: Package, color: "text-purple-500 bg-purple-500/10" },
  shipped: { label: "Shipped", icon: Truck, color: "text-cyan-500 bg-cyan-500/10" },
  out_for_delivery: { label: "Out for Delivery", icon: Truck, color: "text-orange-500 bg-orange-500/10" },
  delivered: { label: "Delivered", icon: CheckCircle2, color: "text-green-500 bg-green-500/10" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "text-red-500 bg-red-500/10" },
};

export function OrderList() {
  const orders = useOrderStore((s) => s.orders);
  const [selectedOrder, setSelectedOrder] = useState<PendingOrder | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[var(--g1-text)]">Recent Orders</h2>
        <button className="text-sm text-[#c8a97e] hover:underline">View All</button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
        <table className="w-full">
          <thead className="border-b border-[var(--g1-border)] bg-[var(--g1-badge-bg)]">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                Items
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                Total
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-[var(--g1-text-subtle)]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--g1-border)]">
            {orders.map((order, index) => {
              const statusInfo = statusConfig[order.orderStatus ?? "pending"];
              const StatusIcon = statusInfo?.icon ?? Clock;
              const itemCount = order.items?.length ?? 0;

              return (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="transition-colors hover:bg-[var(--g1-badge-bg)]"
                >
                  <td className="px-6 py-4 text-sm font-medium text-[var(--g1-text)]">
                    {order.orderId}
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-[var(--g1-text)]">
                        {order.customerName ?? "Guest"}
                      </div>
                      <div className="text-xs text-[var(--g1-text-subtle)]">
                        {order.customerEmail ?? "No email"}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[var(--g1-text-secondary)]">
                    {itemCount} {itemCount === 1 ? "item" : "items"}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-[var(--g1-text)]">
                    {formatPrice(order.totalMMK ?? 0, "MMK")}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${statusInfo?.color ?? "text-gray-500 bg-gray-500/10"}`}>
                      <StatusIcon size={12} />
                      {statusInfo?.label ?? order.orderStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[var(--g1-text-secondary)]">
                    {new Date(order.submittedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="rounded-lg p-2 text-[var(--g1-text-subtle)] hover:bg-[var(--g1-badge-bg)] hover:text-[var(--g1-text)]"
                      title="Manage tracking"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Empty state */}
      {orders.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] py-16">
          <Package size={40} className="mb-3 text-[var(--g1-text-ghost)]" />
          <p className="text-sm font-semibold text-[var(--g1-text)]">No orders yet</p>
          <p className="mt-1 text-xs text-[var(--g1-text-subtle)]">Orders will appear here once customers place them</p>
        </div>
      )}

      {/* Tracking Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <AdminOrderTrackingModal
            order={selectedOrder}
            onClose={() => setSelectedOrder(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
