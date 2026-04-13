import React, { useEffect } from "react";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { enableScreens } from "react-native-screens";
import RootNavigator from "./src/navigation/RootNavigator";
import { useAuthStore } from "./src/store/authStore";
import { getMe } from "./src/services/auth";

enableScreens();

export default function App() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const setAuth = useAuthStore((s) => s.setAuth);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  useEffect(() => {
    const bootstrap = async () => {
      if (!accessToken) return;
      try {
        const res = await getMe();
        const user = res.data?.data?.user;
        if (user) setAuth(user, accessToken, useAuthStore.getState().refreshToken || "");
      } catch {
        clearAuth();
      }
    };
    bootstrap();
  }, [accessToken, clearAuth, setAuth]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <RootNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
