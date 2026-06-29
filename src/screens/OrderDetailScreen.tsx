import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import { fetchOrderById } from "../services/orders";
import { ApiOrder } from "../types";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/types";
import { colors } from "../theme";

const STATUS_STEPS = [
  "ACCEPTED",
  "PREPARING",
  "READY_FOR_PICKUP",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

export default function OrderDetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "OrderDetail">>();
  const [order, setOrder] = useState<ApiOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchOrderById(route.params.id);
        const item = res?.data?.data?.order || null;
        setOrder(item);
      } catch {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    load();
    const timer = setInterval(load, 15000);
    return () => clearInterval(timer);
  }, [route.params.id]);

  return (
    <Screen>
      {loading ? (
        <ActivityIndicator />
      ) : order ? (
        <View style={styles.card}>
          <Text style={styles.title}>Order #{order.id.slice(0, 6)}</Text>
          <Text>Status: {order.status}</Text>
          <Text>Total: ₹{(order.totalAmount / 100).toFixed(0)}</Text>
          <Text style={styles.section}>Tracking</Text>
          {(order.status === "CANCELLED" ? ["CANCELLED"] : STATUS_STEPS).map((s) => {
            const active = order.status === s || STATUS_STEPS.indexOf(order.status) >= STATUS_STEPS.indexOf(s);
            return (
              <View key={s} style={styles.timelineRow}>
                <View style={[styles.dot, active && styles.dotActive]} />
                <Text style={[styles.timelineText, active && styles.timelineTextActive]}>
                  {s.replace(/_/g, " ")}
                </Text>
              </View>
            );
          })}
          <Text style={styles.section}>Items</Text>
          {order.items.map((i) => (
            <Text key={i.itemId}>{i.name} x{i.qty}</Text>
          ))}
        </View>
      ) : (
        <Text>Order not found.</Text>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#ffffff", borderRadius: 12, padding: 12, borderWidth: 1, borderColor: colors.cardBorder },
  title: { fontSize: 18, fontWeight: "700", color: colors.text },
  section: { marginTop: 12, fontWeight: "600" },
  timelineRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#e5e7eb" },
  dotActive: { backgroundColor: colors.primary },
  timelineText: { color: colors.muted, fontSize: 12 },
  timelineTextActive: { color: colors.text, fontWeight: "600" },
});
