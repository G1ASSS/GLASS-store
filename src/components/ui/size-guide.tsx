"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ruler, X } from "lucide-react";

interface SizeGuideProps {
  category: "clothing" | "shoes" | "accessories";
}

const sizeData = {
  clothing: {
    title: "Clothing Size Guide",
    headers: ["Size", "Chest (in)", "Waist (in)", "Hip (in)"],
    rows: [
      ["XS", "32-34", "24-26", "34-36"],
      ["S", "34-36", "26-28", "36-38"],
      ["M", "38-40", "28-30", "38-40"],
      ["L", "42-44", "32-34", "42-44"],
      ["XL", "46-48", "36-38", "46-48"],
      ["XXL", "50-52", "40-42", "50-52"],
    ],
  },
  shoes: {
    title: "Shoe Size Guide",
    headers: ["US", "UK", "EU", "CM"],
    rows: [
      ["6", "5.5", "38", "23.5"],
      ["7", "6.5", "39", "24.5"],
      ["8", "7.5", "40", "25.5"],
      ["9", "8.5", "42", "26.5"],
      ["10", "9.5", "43", "27.5"],
      ["11", "10.5", "44", "28.5"],
    ],
  },
  accessories: {
    title: "Accessories Size Guide",
    headers: ["Size", "Circumference (in)", "Diameter (in)"],
    rows: [
      ["XS", "6.0-6.5", "1.9-2.1"],
      ["S", "6.5-7.0", "2.1-2.2"],
      ["M", "7.0-7.5", "2.2-2.4"],
      ["L", "7.5-8.0", "2.4-2.5"],
      ["XL", "8.0-8.5", "2.5-2.7"],
    ],
  },
};

export function SizeGuide({ category }: SizeGuideProps) {
  const [isOpen, setIsOpen] = useState(false);
  const data = sizeData[category];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 text-sm text-[var(--g1-text-subtle)] underline transition-colors hover:text-[var(--g1-text)]"
      >
        <Ruler size={14} />
        Size Guide
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6 shadow-2xl backdrop-blur-xl"
            >
              {/* Header */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c8a97e]/10">
                    <Ruler size={20} className="text-[#c8a97e]" />
                  </div>
                  <h2 className="text-xl font-bold text-[var(--g1-text)]">
                    {data.title}
                  </h2>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-2 transition-colors hover:bg-[var(--g1-badge-bg)]"
                >
                  <X size={20} className="text-[var(--g1-text-subtle)]" />
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--g1-border)]">
                      {data.headers.map((header) => (
                        <th
                          key={header}
                          className="px-4 py-3 text-left text-sm font-semibold text-[var(--g1-text)]"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.rows.map((row, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-[var(--g1-border)] transition-colors hover:bg-[var(--g1-badge-bg)]"
                      >
                        {row.map((cell, j) => (
                          <td
                            key={j}
                            className="px-4 py-3 text-sm text-[var(--g1-text-subtle)]"
                          >
                            {cell}
                          </td>
                        ))}
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Tips */}
              <div className="mt-6 rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)] p-4">
                <h3 className="mb-2 text-sm font-semibold text-[var(--g1-text)]">
                  Measurement Tips
                </h3>
                <ul className="space-y-1 text-xs text-[var(--g1-text-subtle)]">
                  <li>• Measure yourself in underwear for accuracy</li>
                  <li>• Keep the tape measure parallel to the floor</li>
                  <li>• Don&apos;t pull the tape too tight</li>
                  <li>• If between sizes, order the larger size</li>
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
