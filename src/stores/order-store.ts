import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useNotificationStore } from "./notification-store";

export type OrderPaymentStatus = "pending_verification" | "confirmed" | "rejected";
export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "out_for_delivery" | "delivered" | "cancelled";

export interface TrackingEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  location?: string;
  completed: boolean;
  active: boolean;
}

export interface OrderItem {
  productId: string;
  title: string;
  brand: string;
  category: string;
  quantity: number;
  price: number;
  currency: string;
}

export interface PendingOrder {
  id: string;
  orderId: string;
  transactionNo: string;
  paymentMethod: string;
  paymentMethodName: string;
  totalMMK: number;
  items: OrderItem[];
  submittedAt: string;
  status: OrderPaymentStatus;
  confirmedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  orderStatus: OrderStatus;
  trackingEvents: TrackingEvent[];
  customerName?: string;
  customerEmail?: string;
}

interface OrderStoreState {
  orders: PendingOrder[];
  submitOrder: (order: Omit<PendingOrder, "id" | "submittedAt" | "status" | "orderStatus" | "trackingEvents">) => void;
  confirmOrder: (orderId: string) => void;
  rejectOrder: (orderId: string, reason?: string) => void;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  addTrackingEvent: (orderId: string, event: Omit<TrackingEvent, "id">) => void;
  updateTrackingEvent: (orderId: string, eventId: string, updates: Partial<TrackingEvent>) => void;
  getPendingCount: () => number;
  getOrderByOrderId: (orderId: string) => PendingOrder | undefined;
}

export const useOrderStore = create<OrderStoreState>()(
  persist(
    (set, get) => ({
      orders: [],

      submitOrder: (order) =>
        set({
          orders: [
            {
              ...order,
              id: `ord-${Date.now()}`,
              submittedAt: new Date().toISOString(),
              status: "pending_verification",
              orderStatus: "pending",
              trackingEvents: [
                {
                  id: `evt-${Date.now()}`,
                  title: "Order Placed",
                  description: "Your order has been received and is awaiting payment verification",
                  timestamp: new Date().toISOString(),
                  location: "Online",
                  completed: true,
                  active: false,
                },
              ],
            },
            ...get().orders,
          ],
        }),

      confirmOrder: (orderId) => {
        const order = get().orders.find((o) => o.orderId === orderId);
        set({
          orders: get().orders.map((o) =>
            o.orderId === orderId
              ? { ...o, status: "confirmed", confirmedAt: new Date().toISOString() }
              : o
          ),
        });
        if (order) {
          useNotificationStore.getState().addNotification({
            type: "order",
            title: "Payment Confirmed",
            description: `Your payment for order ${orderId} has been verified. We're now processing your items.`,
            href: `/track/${orderId}`,
          });
        }
      },

      rejectOrder: (orderId, reason) => {
        const order = get().orders.find((o) => o.orderId === orderId);
        set({
          orders: get().orders.map((o) =>
            o.orderId === orderId
              ? {
                  ...o,
                  status: "rejected",
                  rejectedAt: new Date().toISOString(),
                  rejectionReason: reason ?? "Transaction could not be verified.",
                }
              : o
          ),
        });
        if (order) {
          useNotificationStore.getState().addNotification({
            type: "order",
            title: "Payment Verification Failed",
            description: `We couldn't verify your payment for order ${orderId}. ${reason ?? "Please contact support."}`,
            href: `/track/${orderId}`,
          });
        }
      },

      updateOrderStatus: (orderId, newStatus) => {
        set({
          orders: get().orders.map((o) =>
            o.orderId === orderId ? { ...o, orderStatus: newStatus } : o
          ),
        });
      },

      addTrackingEvent: (orderId, event) => {
        set({
          orders: get().orders.map((o) => {
            if (o.orderId !== orderId) return o;
            const updatedEvents = o.trackingEvents.map((e) => ({
              ...e,
              active: false,
            }));
            return {
              ...o,
              trackingEvents: [
                ...updatedEvents,
                {
                  ...event,
                  id: `evt-${Date.now()}`,
                },
              ],
            };
          }),
        });
      },

      updateTrackingEvent: (orderId, eventId, updates) => {
        set({
          orders: get().orders.map((o) => {
            if (o.orderId !== orderId) return o;
            return {
              ...o,
              trackingEvents: o.trackingEvents.map((e) =>
                e.id === eventId ? { ...e, ...updates } : e
              ),
            };
          }),
        });
      },

      getPendingCount: () =>
        get().orders.filter((o) => o.status === "pending_verification").length,

      getOrderByOrderId: (orderId) =>
        get().orders.find((o) => o.orderId === orderId),
    }),
    { name: "g1ass-orders" }
  )
);
