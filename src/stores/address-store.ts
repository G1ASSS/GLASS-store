import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  country: string;
  postalCode?: string;
  isDefault: boolean;
}

interface AddressState {
  addresses: SavedAddress[];
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  updateAddress: (id: string, updates: Partial<SavedAddress>) => void;
  removeAddress: (id: string) => void;
  setDefault: (id: string) => void;
  getDefault: () => SavedAddress | undefined;
}

export const useAddressStore = create<AddressState>()(
  persist(
    (set, get) => ({
      addresses: [],

      addAddress: (address) => {
        const id = `addr_${Date.now()}`;
        const isFirst = get().addresses.length === 0;
        set({
          addresses: [
            ...get().addresses,
            { ...address, id, isDefault: isFirst || address.isDefault },
          ],
        });
        if (address.isDefault) {
          // Unset other defaults
          set({
            addresses: get().addresses.map((a) =>
              a.id === id ? a : { ...a, isDefault: false }
            ),
          });
        }
      },

      updateAddress: (id, updates) =>
        set({
          addresses: get().addresses.map((a) =>
            a.id === id ? { ...a, ...updates } : a
          ),
        }),

      removeAddress: (id) => {
        const remaining = get().addresses.filter((a) => a.id !== id);
        // If removed address was default, make first one default
        if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
          remaining[0].isDefault = true;
        }
        set({ addresses: remaining });
      },

      setDefault: (id) =>
        set({
          addresses: get().addresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        }),

      getDefault: () => get().addresses.find((a) => a.isDefault),
    }),
    { name: "g1ass-addresses" }
  )
);

// Sync address store across browser tabs
if (typeof window !== "undefined") {
  const rehydrateFromStorage = () => {
    try {
      const raw = localStorage.getItem("g1ass-addresses");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.state?.addresses) {
          const stored = parsed.state.addresses;
          const current = useAddressStore.getState().addresses;
          // Only update if data actually changed
          if (JSON.stringify(stored) !== JSON.stringify(current)) {
            useAddressStore.setState({ addresses: stored });
          }
        }
      }
    } catch {}
  };

  // Sync when another tab changes localStorage
  window.addEventListener("storage", (e) => {
    if (e.key === "g1ass-addresses") rehydrateFromStorage();
  });

  // Sync when user switches back to this tab
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") rehydrateFromStorage();
  });
}
