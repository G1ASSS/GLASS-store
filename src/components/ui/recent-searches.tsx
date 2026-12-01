"use client";

import { motion } from "framer-motion";
import { Clock, X, TrendingUp } from "lucide-react";
import { useState } from "react";

interface RecentSearch {
  id: string;
  query: string;
  timestamp: Date;
}

export function RecentSearches() {
  const [searches, setSearches] = useState<RecentSearch[]>(() => [
    { id: "1", query: "wireless headphones", timestamp: new Date(Date.now() - 3600000) },
    { id: "2", query: "smart watch", timestamp: new Date(Date.now() - 7200000) },
    { id: "3", query: "running shoes", timestamp: new Date(Date.now() - 10800000) },
  ]);

  const trendingSearches = [
    "AirPods Pro",
    "iPhone 15",
    "MacBook Air",
    "Apple Watch",
  ];

  const removeSearch = (id: string) => {
    setSearches(searches.filter(s => s.id !== id));
  };

  const clearAll = () => {
    setSearches([]);
  };

  return (
    <div className="space-y-6">
      {/* Recent Searches */}
      {searches.length > 0 && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--g1-text)]">
              <Clock size={16} />
              Recent Searches
            </h3>
            <button
              onClick={clearAll}
              className="text-xs text-[var(--g1-text-subtle)] underline transition-colors hover:text-[var(--g1-text)]"
            >
              Clear all
            </button>
          </div>
          <div className="space-y-2">
            {searches.map((search, i) => (
              <motion.div
                key={search.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group flex items-center justify-between rounded-lg border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2.5 transition-all hover:bg-[var(--g1-badge-bg)]"
              >
                <a
                  href={`/search?q=${encodeURIComponent(search.query)}`}
                  className="flex-1 text-sm text-[var(--g1-text)]"
                >
                  {search.query}
                </a>
                <button
                  onClick={() => removeSearch(search.id)}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <X size={14} className="text-[var(--g1-text-subtle)]" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Trending Searches */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--g1-text)]">
          <TrendingUp size={16} />
          Trending Searches
        </h3>
        <div className="flex flex-wrap gap-2">
          {trendingSearches.map((query, i) => (
            <motion.a
              key={query}
              href={`/search?q=${encodeURIComponent(query)}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-full border border-[var(--g1-border)] bg-[var(--g1-input-bg)] px-4 py-2 text-sm text-[var(--g1-text)] transition-all hover:border-[#c8a97e] hover:bg-[#c8a97e]/10 hover:text-[#c8a97e]"
            >
              {query}
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
