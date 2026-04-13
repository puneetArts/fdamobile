import React from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { useAuthStore } from "../store/authStore";
import { logout } from "../services/auth";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { colors } from "../theme";

export default function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const hasRole = useAuthStore((s) => s.hasRole);

  const handleLogout = async () => {
    try {
      await logout();
    } catch {}
    clearAuth();
    Alert.alert("Logged out");
  };

  return (
    <Screen>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.card}>
        <Text style={styles.name}>{user?.name || "Guest"}</Text>
        <Text style={styles.sub}>{user?.phone}</Text>
        <Text style={styles.sub}>Roles: {user?.roles?.join(", ")}</Text>
      </View>

      <PrimaryButton label="Help" onPress={() => navigation.navigate("Help")} />
      <PrimaryButton label="Get the App" onPress={() => navigation.navigate("GetApp")} />
      <PrimaryButton label="Partner" onPress={() => navigation.navigate("Partner")} />
      <PrimaryButton label="Become Partner" onPress={() => navigation.navigate("BecomePartner")} />
      <PrimaryButton label="Become Delivery Partner" onPress={() => navigation.navigate("BecomeDeliveryPartner")} />

      {hasRole("DELIVERY_PARTNER") && (
        <PrimaryButton label="Delivery Dashboard" onPress={() => navigation.navigate("Delivery")} />
      )}

      {hasRole("ADMIN") && (
        <PrimaryButton label="Admin" onPress={() => navigation.navigate("Admin")} />
      )}

      <PrimaryButton label="Logout" onPress={handleLogout} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: colors.text },
  card: { backgroundColor: "#ffffff", borderRadius: 12, padding: 12, borderWidth: 1, borderColor: colors.cardBorder },
  name: { fontSize: 18, fontWeight: "600", color: colors.text },
  sub: { color: colors.muted, marginTop: 2 },
});
