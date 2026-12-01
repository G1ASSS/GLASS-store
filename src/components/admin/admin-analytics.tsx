"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Users,
  Star,
} from "lucide-react";

const monthlyRevenue = [
  { month: "Sep", revenue: 42000, orders: 320 },
  { month: "Oct", revenue: 58000, orders: 410 },
  { month: "Nov", revenue: 75000, orders: 530 },
  { month: "Dec", revenue: 95000, orders: 720 },
  { month: "Jan", revenue: 68000, orders: 480 },
  { month: "Feb", revenue: 82000, orders: 590 },
  { month: "Mar", revenue: 124000, orders: 840 },
];

const topProducts = [
  { name: "Apple AirPods Pro", sales: 142, revenue: 42460, change: 12 },
  { name: "Sony WH-1000XM5", sales: 98, revenue: 34202, change: 8 },
  { name: "Samsung Galaxy Watch", sales: 87, revenue: 26100, change: -3 },
  { name: "MacBook Air M3", sales: 34, revenue: 40766, change: 22 },
  { name: "iPad Pro 12.9", sales: 56, revenue: 61544, change: 5 },
];

const trafficSources = [
  { source: "Organic Search", visitors: 4200, percent: 42 },
  { source: "Direct", visitors: 2800, percent: 28 },
  { source: "Social Media", visitors: 1500, percent: 15 },
  { source: "Email", visitors: 900, percent: 9 },
  { source: "Referral", visitors: 600, percent: 6 },
];

const sourceColors: Record<string, string> = {
  "Organic Search": "bg-blue-500",
  "Direct": "bg-[#c8a97e]",
  "Social Media": "bg-purple-500",
  "Email": "bg-green-500",
  "Referral": "bg-pink-500",
};

export function AdminAnalytics() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d" | "1y">("30d");

  const maxRevenue = Math.max(...monthlyRevenue.map((d) => d.revenue));

  return (
    <div className="space-y-6">
      {/* Period Selector */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[var(--g1-text)]">Analytics Overview</h2>
        <div className="flex gap-1 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-1">
          {(["7d", "30d", "90d", "1y"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                period === p
                  ? "bg-[#c8a97e] text-white"
                  : "text-[var(--g1-text-subtle)] hover:text-[var(--g1-text)]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Revenue", value: "$124,592", change: "+32%", up: true, icon: DollarSign, color: "text-[#c8a97e] bg-[#c8a97e]/10" },
          { label: "Avg Order Value", value: "$148.32", change: "+8%", up: true, icon: ShoppingBag, color: "text-blue-400 bg-blue-400/10" },
          { label: "Conversion Rate", value: "3.4%", change: "+0.6%", up: true, icon: TrendingUp, color: "text-green-400 bg-green-400/10" },
          { label: "Return Rate", value: "2.1%", change: "-0.4%", up: false, icon: Users, color: "text-purple-400 bg-purple-400/10" },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${kpi.color}`}>
                  <Icon size={20} />
                </div>
                <span className={`flex items-center gap-1 text-xs font-semibold ${kpi.up ? "text-green-400" : "text-red-400"}`}>
                  {kpi.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {kpi.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-[var(--g1-text)]">{kpi.value}</div>
              <div className="text-xs text-[var(--g1-text-subtle)]">{kpi.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Revenue Chart */}
      <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
        <h3 className="mb-6 font-semibold text-[var(--g1-text)]">Monthly Revenue</h3>
        <div className="flex items-end gap-3" style={{ height: 180 }}>
          {monthlyRevenue.map((d, i) => (
            <motion.div
              key={d.month}
              initial={{ height: 0 }}
              animate={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group relative flex flex-1 flex-col items-center justify-end"
            >
              <div className="absolute -top-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-[var(--g1-card-bg)] border border-[var(--g1-border)] px-2 py-1 text-xs font-semibold text-[var(--g1-text)] shadow-lg group-hover:block">
                ${(d.revenue / 1000).toFixed(0)}k
              </div>
              <div
                className="w-full rounded-t-lg bg-gradient-to-t from-[#c8a97e]/40 to-[#c8a97e] transition-opacity hover:opacity-80"
                style={{ height: "100%" }}
              />
              <span className="mt-2 text-[10px] text-[var(--g1-text-subtle)]">{d.month}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Top Products & Traffic Sources */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Products */}
        <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
          <h3 className="mb-4 font-semibold text-[var(--g1-text)]">Top Products</h3>
          <div className="space-y-3">
            {topProducts.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--g1-badge-bg)] text-xs font-bold text-[var(--g1-text-subtle)]">
                  #{i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="truncate text-sm font-medium text-[var(--g1-text)]">{product.name}</div>
                  <div className="text-xs text-[var(--g1-text-subtle)]">{product.sales} sold · ${product.revenue.toLocaleString()}</div>
                </div>
                <span className={`text-xs font-semibold ${product.change >= 0 ? "text-green-400" : "text-red-400"}`}>
                  {product.change >= 0 ? "+" : ""}{product.change}%
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
          <h3 className="mb-4 font-semibold text-[var(--g1-text)]">Traffic Sources</h3>
          <div className="space-y-4">
            {trafficSources.map((src, i) => (
              <motion.div
                key={src.source}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-[var(--g1-text)]">{src.source}</span>
                  <span className="font-semibold text-[var(--g1-text)]">{src.percent}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--g1-badge-bg)]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${src.percent}%` }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className={`h-full rounded-full ${sourceColors[src.source] ?? "bg-gray-500"}`}
                  />
                </div>
                <div className="mt-1 text-xs text-[var(--g1-text-subtle)]">{src.visitors.toLocaleString()} visitors</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
