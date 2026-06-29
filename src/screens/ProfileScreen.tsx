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

const Arrow = () => <Text style={styles.arrow}>›</Text>;

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value || "—"}</Text>
    </View>
  );
}

function ActionItem({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <View style={styles.actionItem}>
      <Text style={styles.actionLabel} onPress={onPress}>{label}</Text>
      <Arrow />
    </View>
  );
}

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
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{(user?.name || "G").charAt(0)}</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{user?.name || "Guest"}</Text>
          <Text style={styles.sub}>{user?.phone || ""}</Text>
          <Text style={styles.roleChip}>{user?.roles?.join(" • ") || "CUSTOMER"}</Text>
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Account</Text>
        <Row label="Name" value={user?.name || "Guest"} />
        <Row label="Phone" value={user?.phone || ""} />
        <Row label="Status" value="Active" />
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Orders & Support</Text>
        <ActionItem label="Help Center" onPress={() => navigation.navigate("Help")} />
        <ActionItem label="Get the App" onPress={() => navigation.navigate("GetApp")} />
        <ActionItem label="Offers" onPress={() => navigation.navigate("Offers")} />
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Partner</Text>
        <ActionItem label="Partner Dashboard" onPress={() => navigation.navigate("Partner")} />
        <ActionItem label="Become Partner" onPress={() => navigation.navigate("BecomePartner")} />
        <ActionItem label="Become Delivery Partner" onPress={() => navigation.navigate("BecomeDeliveryPartner")} />
        {hasRole("DELIVERY_PARTNER") && (
          <ActionItem label="Delivery Dashboard" onPress={() => navigation.navigate("Delivery")} />
        )}
        {hasRole("ADMIN") && (
          <ActionItem label="Admin" onPress={() => navigation.navigate("Admin")} />
        )}
      </View>

      <View style={styles.logoutWrap}>
        <PrimaryButton label="Logout" onPress={handleLogout} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 24, fontWeight: "800", color: colors.primary },
  headerInfo: { flex: 1 },
  name: { fontSize: 18, fontWeight: "700", color: colors.text },
  sub: { color: colors.muted, marginTop: 2 },
  roleChip: {
    marginTop: 6,
    alignSelf: "flex-start",
    backgroundColor: colors.primarySoft,
    color: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 11,
    fontWeight: "700",
  },
  sectionCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  sectionTitle: { fontSize: 14, fontWeight: "800", color: colors.text, marginBottom: 8 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6 },
  rowLabel: { color: colors.muted },
  rowValue: { color: colors.text, fontWeight: "600" },
  actionItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionLabel: { color: colors.text, fontWeight: "600" },
  arrow: { color: colors.lightText, fontSize: 18 },
  logoutWrap: { marginTop: 8 },
});
