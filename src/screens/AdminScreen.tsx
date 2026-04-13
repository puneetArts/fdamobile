import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { approveRestaurant, fetchAdminAnalytics, fetchAdminRestaurants, suspendRestaurant } from "../services/admin";
import { colors } from "../theme";

export default function AdminScreen() {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const [a, r] = await Promise.all([fetchAdminAnalytics(), fetchAdminRestaurants()]);
      setAnalytics(a.data?.data || null);
      const list = r?.data?.data?.restaurants;
      setRestaurants(Array.isArray(list) ? list : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <Screen>
      <Text style={styles.title}>Admin</Text>
      {loading ? (
        <ActivityIndicator />
      ) : (
        <>
          <View style={styles.card}>
            <Text>Total Orders: {analytics?.totalOrders ?? "-"}</Text>
            <Text>Total Revenue: {analytics?.totalRevenue ?? "-"}</Text>
          </View>
          <Text style={styles.section}>Restaurants</Text>
          {restaurants.length === 0 ? (
            <Text style={styles.empty}>No restaurants found</Text>
          ) : (
            restaurants.map((r) => (
              <View style={styles.card} key={r.id}>
                <Text style={styles.bold}>{r.name}</Text>
                <View style={styles.row}>
                  <PrimaryButton label="Approve" onPress={() => approveRestaurant(r.id).then(load)} />
                  <PrimaryButton label="Suspend" onPress={() => suspendRestaurant(r.id).then(load)} />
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
  bold: { fontWeight: "600" },
  empty: { color: colors.muted, marginTop: 6 },
});
