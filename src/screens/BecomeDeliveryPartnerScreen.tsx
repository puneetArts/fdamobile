import React, { useState } from "react";
import { Alert, StyleSheet, Text } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { deliveryPartnerUpgrade } from "../services/auth";
import { useAuthStore } from "../store/authStore";
import { colors } from "../theme";

export default function BecomeDeliveryPartnerScreen() {
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);

  const handleUpgrade = async () => {
    try {
      setLoading(true);
      const res = await deliveryPartnerUpgrade();
      const data = res.data?.data;
      if (data?.user && data?.accessToken) {
        setAuth(data.user, data.accessToken, data.refreshToken);
      }
      Alert.alert("Success", "You are now a delivery partner.");
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Upgrade failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Text style={styles.title}>Become a Delivery Partner</Text>
      <Text style={styles.sub}>Deliver orders and earn on the go.</Text>
      <PrimaryButton label={loading ? "Submitting..." : "Upgrade Account"} onPress={handleUpgrade} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: colors.text },
  sub: { color: colors.muted, marginBottom: 8 },
});
