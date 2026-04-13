import { create } from "zustand";
import { persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "../types";
import { useCartStore } from "./cartStore";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isHydrating: boolean;
  setAuth: (user: User, accessToken: string, refreshToken: string) => void;
  clearAuth: () => void;
  setHydrating: (v: boolean) => void;
  isAuthenticated: () => boolean;
  hasRole: (role: string) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isHydrating: true,

      setAuth: (user, accessToken, refreshToken) => {
        set({ user, accessToken, refreshToken });
        useCartStore.setState({ restaurantId: null, restaurantName: "", items: [] });
      },

      clearAuth: () => {
        set({ user: null, accessToken: null, refreshToken: null });
        useCartStore.setState({ restaurantId: null, restaurantName: "", items: [] });
      },

      setHydrating: (v) => set({ isHydrating: v }),

      isAuthenticated: () => !!get().user,

      hasRole: (role) => get().user?.roles?.includes(role) ?? false,
    }),
    {
      name: "fda-auth",
      storage: {
        getItem: async (name) => {
          const value = await AsyncStorage.getItem(name);
          return value ?? null;
        },
        setItem: async (name, value) => {
          await AsyncStorage.setItem(name, value);
        },
        removeItem: async (name) => {
          await AsyncStorage.removeItem(name);
        },
      },
      onRehydrateStorage: () => (state) => {
        state?.setHydrating(false);
      },
    }
  )
);
