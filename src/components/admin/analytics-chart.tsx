"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

interface DataPoint {
  label: string;
  value: number;
}

interface AnalyticsChartProps {
  title: string;
  data: DataPoint[];
  color?: string;
  trend?: number;
}

export function AnalyticsChart({ title, data, color = "#c8a97e", trend }: AnalyticsChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value));
  const minValue = Math.min(...data.map((d) => d.value));
  const range = maxValue - minValue;

  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 backdrop-blur-xl">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--g1-text)]">{title}</h3>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-sm font-medium ${trend >= 0 ? "text-green-500" : "text-red-500"}`}>
            {trend >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>

      <div className="flex h-48 items-end gap-2">
        {data.map((point, index) => {
          const heightPercent = range > 0 ? ((point.value - minValue) / range) * 100 : 50;
          
          return (
            <div key={index} className="group relative flex flex-1 flex-col items-center">
              {/* Tooltip */}
              <div className="absolute -top-12 hidden rounded-lg border border-[var(--g1-border)] bg-[var(--g1-card-bg)] px-3 py-1.5 text-xs font-medium text-[var(--g1-text)] shadow-lg group-hover:block">
                {point.value.toLocaleString()}
              </div>

              {/* Bar */}
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${heightPercent}%` }}
                transition={{ delay: index * 0.05, duration: 0.5, ease: "easeOut" }}
                className="w-full rounded-t-lg transition-all hover:opacity-80"
                style={{
                  background: `linear-gradient(to top, ${color}, ${color}99)`,
                  minHeight: "4px",
                }}
              />

              {/* Label */}
              <div className="mt-2 text-xs text-[var(--g1-text-subtle)]">
                {point.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
