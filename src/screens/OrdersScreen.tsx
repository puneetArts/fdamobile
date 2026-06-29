import React, { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import SecondaryButton from "../components/SecondaryButton";
import { fetchOrderHistory } from "../services/orders";
import { ApiOrder } from "../types";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { colors } from "../theme";

export default function OrdersScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchOrderHistory();
        const list = res?.data?.data?.orders;
        setOrders(Array.isArray(list) ? list : []);
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <Screen>
      <Text style={styles.title}>Orders</Text>
      {loading ? (
        <ActivityIndicator />
      ) : orders.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptySub}>Order something tasty and it will appear here.</Text>
          <SecondaryButton label="Browse Restaurants" onPress={() => navigation.navigate("Home")} />
        </View>
      ) : (
        orders.map((order) => (
          <Pressable key={order.id} style={styles.card} onPress={() => navigation.navigate("OrderDetail", { id: order.id })}>
            <Text style={styles.cardTitle}>Order #{order.id.slice(0, 6)}</Text>
            <Text style={styles.cardSub}>Status: {order.status}</Text>
            <Text style={styles.cardSub}>Total: ₹{(order.totalAmount / 100).toFixed(0)}</Text>
          </Pressable>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: colors.text },
  card: { backgroundColor: "#ffffff", borderRadius: 12, padding: 12, marginTop: 12, borderWidth: 1, borderColor: colors.cardBorder },
  cardTitle: { fontWeight: "600", color: colors.text },
  cardSub: { color: colors.muted, marginTop: 2 },
  emptyWrap: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10 },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: colors.text },
  emptySub: { color: colors.muted, textAlign: "center" },
});
