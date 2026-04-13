import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { acceptDeliveryOrder, fetchActiveDelivery, fetchAvailableOrders, markOrderDelivered, rejectDeliveryOrder, toggleOnlineStatus } from "../services/delivery";
import { colors } from "../theme";

export default function DeliveryScreen() {
  const [available, setAvailable] = useState<any[]>([]);
  const [active, setActive] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const [a, b] = await Promise.all([fetchAvailableOrders(), fetchActiveDelivery()]);
      const list = a?.data?.data?.orders;
      const current = b?.data?.data?.order || null;
      setAvailable(Array.isArray(list) ? list : []);
      setActive(current);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <Screen>
      <Text style={styles.title}>Delivery Dashboard</Text>
      <PrimaryButton label="Toggle Online" onPress={() => toggleOnlineStatus().then(load)} />

      {loading ? (
        <ActivityIndicator />
      ) : (
        <>
          <Text style={styles.section}>Active Delivery</Text>
          {active ? (
            <View style={styles.card}>
              <Text>Order #{active.id?.slice(0, 6)}</Text>
              <PrimaryButton label="Mark Delivered" onPress={() => markOrderDelivered(active.id).then(load)} />
            </View>
          ) : (
            <Text style={styles.empty}>No active delivery</Text>
          )}

          <Text style={styles.section}>Available Orders</Text>
          {available.length === 0 ? (
            <Text style={styles.empty}>No orders available</Text>
          ) : (
            available.map((o) => (
              <View style={styles.card} key={o.id}>
                <Text>Order #{o.id?.slice(0, 6)}</Text>
                <View style={styles.row}>
                  <PrimaryButton label="Accept" onPress={() => acceptDeliveryOrder(o.id).then(load)} />
                  <PrimaryButton label="Reject" onPress={() => rejectDeliveryOrder(o.id).then(load)} />
                </View>
              </View>
            ))
          )}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: colors.text },
  section: { fontWeight: "600", marginTop: 12 },
  card: { backgroundColor: "#ffffff", borderRadius: 12, padding: 12, marginTop: 10, gap: 8, borderWidth: 1, borderColor: colors.cardBorder },
  row: { flexDirection: "row", gap: 8 },
  empty: { color: colors.muted, marginTop: 6 },
});
