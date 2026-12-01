"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, MapPin, X } from "lucide-react";

interface SocialProofNotification {
  id: string;
  type: "purchase" | "view";
  product: string;
  location: string;
  timeAgo: string;
}

const sampleNotifications: SocialProofNotification[] = [
  {
    id: "1",
    type: "purchase",
    product: "Apple AirPods Pro",
    location: "Yangon, Myanmar",
    timeAgo: "2 minutes ago",
  },
  {
    id: "2",
    type: "view",
    product: "Samsung Galaxy Watch",
    location: "Bangkok, Thailand",
    timeAgo: "5 minutes ago",
  },
  {
    id: "3",
    type: "purchase",
    product: "Sony WH-1000XM5",
    location: "Singapore",
    timeAgo: "8 minutes ago",
  },
];

export function SocialProofNotifications() {
  const [notifications, setNotifications] = useState<SocialProofNotification[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let index = 0;
    
    const showNotification = () => {
      setIsVisible(true);
      setNotifications([sampleNotifications[index]]);
      
      setTimeout(() => {
        setIsVisible(false);
      }, 5000);

      index = (index + 1) % sampleNotifications.length;
    };

    const interval = setInterval(showNotification, 8000);
    showNotification(); // Show first one immediately

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && notifications.length > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          className="fixed bottom-6 left-6 z-40 max-w-sm"
        >
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4 shadow-xl backdrop-blur-xl"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c8a97e]/10">
                  <ShoppingBag size={18} className="text-[#c8a97e]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--g1-text)]">
                    {notification.type === "purchase" ? "Someone purchased" : "Someone is viewing"}
                  </p>
                  <p className="text-sm font-semibold text-[var(--g1-text)]">
                    {notification.product}
                  </p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-[var(--g1-text-subtle)]">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {notification.location}
                    </span>
                    <span>{notification.timeAgo}</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsVisible(false)}
                  className="shrink-0 rounded-lg p-1 transition-colors hover:bg-[var(--g1-badge-bg)]"
                >
                  <X size={14} className="text-[var(--g1-text-subtle)]" />
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
