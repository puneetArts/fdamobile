import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import { fetchMenu } from "../services/foodItems";
import { ApiMenuItem } from "../types";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/types";
import { useCartStore } from "../store/cartStore";
import { colors } from "../theme";
import { resolveImageUrl } from "../utils/resolveImageUrl";

const safeUri = (value: unknown) => (typeof value === "string" && value.trim().length ? value : null);

export default function RestaurantDetailScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "RestaurantDetail">>();
  const { id, name } = route.params;
  const [menu, setMenu] = useState<ApiMenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchMenu(id);
        const list = res?.data?.data?.items;
        setMenu(Array.isArray(list) ? list : []);
      } catch {
        setMenu([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  return (
    <Screen>
      <Text style={styles.title}>{name}</Text>
      {loading ? (
        <ActivityIndicator />
      ) : menu.length === 0 ? (
        <Text style={styles.empty}>No items available</Text>
      ) : (
        menu.map((item) => {
          const imageUrl = resolveImageUrl(safeUri(item.imageUrl) || undefined);
          return (
            <View style={styles.item} key={item.id}>
              <Image
                source={{ uri: imageUrl || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=300&q=80" }}
                style={styles.itemImage}
              />
              <View style={styles.itemBody}>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text style={styles.itemSub}>₹{(item.price / 100).toFixed(0)}</Text>
                <Pressable
                  style={styles.addButton}
                  onPress={() =>
                    addItem(id, name, {
                      id: item.id,
                      name: item.name,
                      price: item.price,
                      imageUrl: item.imageUrl,
                      isVeg: item.isVeg,
                    })
                  }
                >
                  <Text style={styles.addButtonText}>Add</Text>
                </Pressable>
              </View>
            </View>
          );
        })
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: colors.text },
  item: { flexDirection: "row", gap: 12, backgroundColor: "#ffffff", borderRadius: 12, padding: 12, marginTop: 12, borderWidth: 1, borderColor: colors.cardBorder },
  itemImage: { width: 80, height: 80, borderRadius: 10 },
  itemBody: { flex: 1 },
  itemTitle: { fontSize: 16, fontWeight: "600", color: colors.text },
  itemSub: { color: colors.muted, marginTop: 4 },
  addButton: { marginTop: 8, backgroundColor: colors.primary, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, alignSelf: "flex-start" },
  addButtonText: { color: "#FFFFFF", fontWeight: "700" },
  empty: { color: colors.muted, marginTop: 8 },
});
