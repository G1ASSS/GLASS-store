"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Package, TrendingDown } from "lucide-react";
import { formatPrice } from "@/lib/sample-data";

interface InventoryAlert {
  id: string;
  productName: string;
  currentStock: number;
  minStock: number;
  category: string;
  price: number;
  severity: "low" | "critical" | "out";
}

const sampleAlerts: InventoryAlert[] = [
  {
    id: "g1_009",
    productName: "Premium Wireless Headphones",
    currentStock: 2,
    minStock: 10,
    category: "Electronics",
    price: 199.99,
    severity: "critical",
  },
  {
    id: "g1_010",
    productName: "Designer Sunglasses",
    currentStock: 0,
    minStock: 5,
    category: "Accessories",
    price: 299.00,
    severity: "out",
  },
  {
    id: "g1_007",
    productName: "Luxury Watch",
    currentStock: 4,
    minStock: 8,
    category: "Accessories",
    price: 899.00,
    severity: "low",
  },
];

const severityConfig = {
  low: {
    label: "Low Stock",
    icon: TrendingDown,
    color: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
  },
  critical: {
    label: "Critical",
    icon: AlertTriangle,
    color: "text-orange-500 bg-orange-500/10 border-orange-500/20",
  },
  out: {
    label: "Out of Stock",
    icon: Package,
    color: "text-red-500 bg-red-500/10 border-red-500/20",
  },
};

export function InventoryAlerts() {
  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[var(--g1-text)]">
          Inventory Alerts
        </h2>
        <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-500">
          {sampleAlerts.length} alerts
        </span>
      </div>

      <div className="space-y-3">
        {sampleAlerts.map((alert, index) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-xl border p-4 ${config.color}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-[var(--g1-text)]">
                      {alert.productName}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--g1-text-subtle)]">
                      {alert.category} • {formatPrice(alert.price)}
                    </p>
                    <div className="mt-2 flex items-center gap-4 text-xs">
                      <span className="text-[var(--g1-text-secondary)]">
                        Current: <span className="font-semibold">{alert.currentStock}</span>
                      </span>
                      <span className="text-[var(--g1-text-secondary)]">
                        Min: <span className="font-semibold">{alert.minStock}</span>
                      </span>
                    </div>
                  </div>
                </div>
                <span className="rounded-full px-2.5 py-1 text-xs font-semibold">
                  {config.label}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <button className="mt-4 w-full rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] py-2.5 text-sm font-medium text-[var(--g1-text)] transition-colors hover:bg-[var(--g1-badge-bg)]">
        View All Inventory
      </button>
    </div>
  );
}
