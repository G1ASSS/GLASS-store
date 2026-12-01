"use client";

import { motion } from "framer-motion";
import { Users, ShoppingBag, TrendingUp, MapPin } from "lucide-react";

interface CustomerMetric {
  label: string;
  value: string;
  change: string;
  positive: boolean;
}

const metrics: CustomerMetric[] = [
  { label: "Total Customers", value: "8,492", change: "+18%", positive: true },
  { label: "Active This Month", value: "3,241", change: "+12%", positive: true },
  { label: "Avg. Order Value", value: "$156.80", change: "+8%", positive: true },
  { label: "Repeat Rate", value: "42%", change: "-3%", positive: false },
];

const topCustomers = [
  { name: "Sarah Johnson", orders: 24, spent: 3840, location: "Yangon" },
  { name: "Michael Chen", orders: 18, spent: 2970, location: "Mandalay" },
  { name: "Emma Williams", orders: 15, spent: 2450, location: "Naypyidaw" },
  { name: "David Lee", orders: 12, spent: 1920, location: "Yangon" },
];

const customerSegments = [
  { label: "VIP", count: 142, percentage: 1.7, color: "#c8a97e" },
  { label: "Regular", count: 2847, percentage: 33.5, color: "#3b82f6" },
  { label: "New", count: 3215, percentage: 37.9, color: "#10b981" },
  { label: "Inactive", count: 2288, percentage: 26.9, color: "#6b7280" },
];

export function CustomerInsights() {
  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-xl"
          >
            <div className="mb-2 flex items-center justify-between">
              <Users size={20} className="text-[#c8a97e]" />
              <span
                className={`text-sm font-medium ${
                  metric.positive ? "text-green-500" : "text-red-500"
                }`}
              >
                {metric.change}
              </span>
            </div>
            <h3 className="mb-1 text-2xl font-bold text-[var(--g1-text)]">
              {metric.value}
            </h3>
            <p className="text-sm text-[var(--g1-text-subtle)]">{metric.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Customers */}
        <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-xl">
          <h3 className="mb-4 text-lg font-semibold text-[var(--g1-text)]">
            Top Customers
          </h3>
          <div className="space-y-3">
            {topCustomers.map((customer, i) => (
              <motion.div
                key={customer.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--g1-badge-bg)] text-sm font-semibold text-[#c8a97e]">
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-medium text-[var(--g1-text)]">
                      {customer.name}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[var(--g1-text-subtle)]">
                      <MapPin size={12} />
                      {customer.location}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-[var(--g1-text)]">
                    ${customer.spent.toLocaleString()}
                  </div>
                  <div className="text-xs text-[var(--g1-text-subtle)]">
                    {customer.orders} orders
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Customer Segments */}
        <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-xl">
          <h3 className="mb-4 text-lg font-semibold text-[var(--g1-text)]">
            Customer Segments
          </h3>
          <div className="space-y-4">
            {customerSegments.map((segment, i) => (
              <motion.div
                key={segment.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-[var(--g1-text)]">
                    {segment.label}
                  </span>
                  <span className="text-[var(--g1-text-subtle)]">
                    {segment.count.toLocaleString()} ({segment.percentage}%)
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[var(--g1-badge-bg)]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${segment.percentage}%` }}
                    transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: segment.color }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4">
            <div className="flex items-center gap-3">
              <TrendingUp size={20} className="text-green-500" />
              <div>
                <div className="text-sm font-medium text-[var(--g1-text)]">
                  Customer Growth
                </div>
                <div className="text-xs text-[var(--g1-text-subtle)]">
                  +18% new customers this month
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
