import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Notification {
  id: string;
  type: "order" | "promo" | "system" | "delivery";
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  href?: string;
}

const initialNotifications: Notification[] = [
  {
    id: "n1",
    type: "delivery",
    title: "Out for delivery",
    description: "Your order G1-20260315-001 is on its way!",
    timestamp: "2m ago",
    read: false,
    href: "/orders",
  },
  {
    id: "n2",
    type: "promo",
    title: "Flash Sale: 20% Off",
    description: "Use code GLASS20 on orders over $100. Ends tonight!",
    timestamp: "1h ago",
    read: false,
    href: "/deals",
  },
  {
    id: "n3",
    type: "order",
    title: "Order confirmed",
    description: "G1-20260315-001 has been confirmed and is being processed.",
    timestamp: "3h ago",
    read: true,
    href: "/orders",
  },
  {
    id: "n4",
    type: "system",
    title: "Welcome to G1ASS Store",
    description: "Use code WELCOME10 for 10% off your first order.",
    timestamp: "1d ago",
    read: true,
    href: "/search",
  },
  {
    id: "n5",
    type: "delivery",
    title: "Package delivered",
    description: "Your order G1-20260310-002 has been delivered.",
    timestamp: "5d ago",
    read: true,
    href: "/orders",
  },
  {
    id: "n6",
    type: "promo",
    title: "VIP Members: $50 Off",
    description: "Use code VIP50 on VIP orders over $300. This weekend only!",
    timestamp: "6h ago",
    read: false,
    href: "/vip",
  },
  {
    id: "n7",
    type: "order",
    title: "Refund processed",
    description: "Your refund of $45.00 for G1-20260301-005 has been issued.",
    timestamp: "2d ago",
    read: true,
    href: "/orders",
  },
  {
    id: "n8",
    type: "delivery",
    title: "Shipped: G1-20260314-003",
    description: "Estimated delivery: March 18. Track your order for live updates.",
    timestamp: "12h ago",
    read: false,
    href: "/orders",
  },
  {
    id: "n9",
    type: "system",
    title: "New feature: Compare Products",
    description: "Compare up to 3 products side-by-side. Try it on any product page!",
    timestamp: "3d ago",
    read: true,
    href: "/compare",
  },
  {
    id: "n10",
    type: "promo",
    title: "Free Shipping Weekend",
    description: "All orders ship free this weekend with code FREESHIP.",
    timestamp: "4d ago",
    read: true,
    href: "/deals",
  },
];

interface NotificationState {
  notifications: Notification[];
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  addNotification: (n: Omit<Notification, "id" | "timestamp" | "read">) => void;
  markAsRead: (id: string) => void;
  markAllRead: () => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
  restoreDefaults: () => void;
  getUnreadCount: () => number;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: initialNotifications,
      isOpen: false,

      setOpen: (open) => set({ isOpen: open }),

      addNotification: (n) =>
        set({
          notifications: [
            {
              ...n,
              id: `n-${Date.now()}`,
              timestamp: "just now",
              read: false,
            },
            ...get().notifications,
          ],
        }),

      markAsRead: (id) =>
        set({
          notifications: get().notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }),

      markAllRead: () =>
        set({
          notifications: get().notifications.map((n) => ({
            ...n,
            read: true,
          })),
        }),

      removeNotification: (id) =>
        set({
          notifications: get().notifications.filter((n) => n.id !== id),
        }),

      clearAll: () => set({ notifications: [] }),

      restoreDefaults: () => set({ notifications: initialNotifications }),

      getUnreadCount: () =>
        get().notifications.filter((n) => !n.read).length,
    }),
    { name: "g1ass-notifications" }
  )
);
