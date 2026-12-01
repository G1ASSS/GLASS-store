import { create } from "zustand";

export interface Toast {
  id: string;
  type: "success" | "error" | "info" | "cart";
  title: string;
  description?: string;
  productImage?: string;
  duration?: number;
}

interface ToastState {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
  clearAll: () => void;
}

let toastId = 0;

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],

  addToast: (toast) => {
    const id = `toast_${++toastId}`;
    const duration = toast.duration ?? 3000;

    set({ toasts: [...get().toasts, { ...toast, id }] });

    setTimeout(() => {
      get().removeToast(id);
    }, duration);
  },

  removeToast: (id) => {
    set({ toasts: get().toasts.filter((t) => t.id !== id) });
  },

  clearAll: () => set({ toasts: [] }),
}));
