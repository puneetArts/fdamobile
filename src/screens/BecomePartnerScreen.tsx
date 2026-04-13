import React, { useState } from "react";
import { Alert, StyleSheet, Text } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { partnerUpgrade } from "../services/auth";
import { useAuthStore } from "../store/authStore";
import { colors } from "../theme";

export default function BecomePartnerScreen() {
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);

  const handleUpgrade = async () => {
    try {
      setLoading(true);
      const res = await partnerUpgrade();
      const data = res.data?.data;
      if (data?.user && data?.accessToken) {
        setAuth(data.user, data.accessToken, data.refreshToken);
      }
      Alert.alert("Success", "Your account is now a partner.");
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Upgrade failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Text style={styles.title}>Become a Partner</Text>
      <Text style={styles.sub}>List your restaurant and reach more customers.</Text>
      <PrimaryButton label={loading ? "Submitting..." : "Upgrade Account"} onPress={handleUpgrade} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: colors.text },
  sub: { color: colors.muted, marginBottom: 8 },
});
