"use client";

import { Bell } from "lucide-react";
import { useNotificationStore } from "@/stores/notification-store";
import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function NotificationBell() {
  const router = useRouter();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const rawUnreadCount = useNotificationStore((s) => s.getUnreadCount());
  const unreadCount = mounted ? rawUnreadCount : 0;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => router.push("/notifications")}
        className="relative rounded-xl p-2.5 text-[var(--g1-icon)] transition-all hover:bg-[var(--g1-glass-bg-hover)] hover:text-[var(--g1-text)]"
        aria-label="Notifications"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute right-1 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gradient-to-tr from-[#c8a97e] to-[#a88a5e] px-1 text-[9px] font-bold text-white shadow-sm">
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  );
}
