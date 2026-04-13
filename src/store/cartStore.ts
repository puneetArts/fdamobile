import { create } from "zustand";
import { persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuthStore } from "./authStore";

export interface CartItem {
  id: string;
  name: string;
  price: number; // in paise
  imageUrl: string | null;
  isVeg: boolean;
  qty: number;
}

interface CartState {
  restaurantId: string | null;
  restaurantName: string;
  items: CartItem[];
  addItem: (restaurantId: string, restaurantName: string, item: Omit<CartItem, "qty">) => void;
  removeItem: (itemId: string) => void;
  incrementItem: (itemId: string) => void;
  decrementItem: (itemId: string) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalAmount: () => number; // in paise
}

const namespacedKey = (name: string) => {
  const userId = useAuthStore.getState().user?.id || "guest";
  return `${name}:${userId}`;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      restaurantId: null,
      restaurantName: "",
      items: [],

      addItem: (restaurantId, restaurantName, item) => {
        const { restaurantId: currentRestaurantId, items } = get();

        if (currentRestaurantId && currentRestaurantId !== restaurantId) {
          set({ restaurantId, restaurantName, items: [{ ...item, qty: 1 }] });
          return;
        }

        const existing = items.find((i) => i.id === item.id);
        if (existing) {
          set({ items: items.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) });
        } else {
          set({ restaurantId, restaurantName, items: [...items, { ...item, qty: 1 }] });
        }
      },

      removeItem: (itemId) => {
        const items = get().items.filter((i) => i.id !== itemId);
        set({ items, ...(items.length === 0 && { restaurantId: null, restaurantName: "" }) });
      },

      incrementItem: (itemId) => {
        set({ items: get().items.map((i) => i.id === itemId ? { ...i, qty: i.qty + 1 } : i) });
      },

      decrementItem: (itemId) => {
        const items = get().items
          .map((i) => i.id === itemId ? { ...i, qty: i.qty - 1 } : i)
          .filter((i) => i.qty > 0);
        set({ items, ...(items.length === 0 && { restaurantId: null, restaurantName: "" }) });
      },

      clearCart: () => set({ restaurantId: null, restaurantName: "", items: [] }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.qty, 0),

      totalAmount: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
    }),
    {
      name: "fda-cart",
      storage: {
        getItem: async (name) => {
          const key = namespacedKey(name);
          return AsyncStorage.getItem(key);
        },
        setItem: async (name, value) => {
          const key = namespacedKey(name);
          await AsyncStorage.setItem(key, value);
        },
        removeItem: async (name) => {
          const key = namespacedKey(name);
          await AsyncStorage.removeItem(key);
        },
      },
    }
  )
);
