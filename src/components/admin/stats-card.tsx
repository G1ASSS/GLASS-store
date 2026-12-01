"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  change?: string;
  positive?: boolean;
  index?: number;
}

export function StatsCard({ label, value, icon: Icon, change, positive, index = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-xl transition-all hover:border-[var(--g1-border-hover)] hover:shadow-[var(--g1-shadow-card)]"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--g1-badge-bg)]">
          <Icon size={24} className="text-[#c8a97e]" />
        </div>
        {change && (
          <span
            className={`text-sm font-medium ${
              positive ? "text-green-500" : "text-red-500"
            }`}
          >
            {change}
          </span>
        )}
      </div>
      <h3 className="mb-1 text-2xl font-bold text-[var(--g1-text)]">
        {value}
      </h3>
      <p className="text-sm text-[var(--g1-text-subtle)]">
        {label}
      </p>
    </motion.div>
  );
}
