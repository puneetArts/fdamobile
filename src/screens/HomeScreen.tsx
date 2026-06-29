import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Screen from "../components/Screen";
import { categories } from "../data/categories";
import { offers } from "../data/offers";
import { fetchRestaurants } from "../services/restaurants";
import { ApiRestaurant } from "../types";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { colors } from "../theme";
import { resolveImageUrl } from "../utils/resolveImageUrl";

const safeUri = (value: unknown) => (typeof value === "string" && value.trim().length ? value : null);

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [restaurants, setRestaurants] = useState<ApiRestaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState<number | null>(null);

  const normalized = useMemo(() => search.trim().toLowerCase(), [search]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchRestaurants({ search: normalized || undefined });
        const list = res?.data?.data?.restaurants;
        setRestaurants(Array.isArray(list) ? list : []);
      } catch {
        setRestaurants([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [normalized]);

  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Order food &
          <Text style={styles.heroAccent}> groceries</Text> delivered
        </Text>
        <Text style={styles.heroSub}>Discover the best food & drinks from restaurants near you.</Text>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search restaurants or cuisines"
            value={search}
            onChangeText={setSearch}
          />
          <Pressable style={styles.searchButton}>
            <Text style={styles.searchButtonText}>Search</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.sectionTitle}>What’s on your mind?</Text>
      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => {
          const isActive = activeCat === item.id;
          return (
            <Pressable style={styles.categoryItem} onPress={() => setActiveCat(isActive ? null : item.id)}>
              <View style={[styles.categoryCircle, { borderColor: isActive ? colors.primary : colors.border }]}>
                <Image source={{ uri: item.image }} style={styles.categoryImage} />
              </View>
              <Text style={[styles.categoryText, { color: isActive ? colors.primary : colors.text }]}>{item.name}</Text>
            </Pressable>
          );
        }}
      />
      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>Best Offers For You</Text>
      <View style={styles.offerGrid}>
        {offers.map((offer) => (
          <View key={offer.id} style={[styles.offerCard, { backgroundColor: offer.color }]}> 
            <View>
              <Text style={styles.offerTitle}>{offer.title}</Text>
              <Text style={styles.offerSub}>{offer.subtitle}</Text>
            </View>
            <View style={styles.offerCodeBox}>
              <Text style={styles.offerCode}>{offer.code}</Text>
            </View>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Restaurants</Text>
      {loading ? (
        <ActivityIndicator />
      ) : restaurants.length === 0 ? (
        <Text style={styles.empty}>No restaurants found</Text>
      ) : (
        restaurants.map((item) => {
          const imageUrl = resolveImageUrl(safeUri(item.imageUrl) || undefined);
          return (
            <Pressable
              key={item.id}
              style={styles.card}
              onPress={() => navigation.navigate("RestaurantDetail", { id: item.id, name: item.name })}
            >
              {imageUrl ? (
                <Image source={{ uri: imageUrl }} style={styles.cardImage} />
              ) : (
                <View style={styles.cardImageFallback}>
                  <Text style={styles.cardFallbackText}>{item.name.charAt(0)}</Text>
                </View>
              )}
              <View style={styles.cardBody}>
                <View style={styles.cardRow}>
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  <View style={[styles.vegBadge, item.isVeg ? styles.veg : styles.nonVeg]}>
                    <Text style={styles.vegText}>{item.isVeg ? "🟢 Veg" : "🔴 Non-Veg"}</Text>
                  </View>
                </View>
                <Text style={styles.cardMeta}>{item.openingTime} – {item.closingTime}</Text>
                <Text style={styles.cardSub}>{item.cuisines?.join(", ")}</Text>
                <Text style={styles.cardCity}>{item.city}</Text>
              </View>
            </Pressable>
          );
        })
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.heroBg,
    borderRadius: 18,
    padding: 16,
    gap: 10,
  },
  heroTitle: { fontSize: 26, fontWeight: "800", color: colors.text },
  heroAccent: { color: colors.primary },
  heroSub: { color: colors.muted },
  searchRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#ffffff",
    color: "#111827",
  },
  searchButton: { backgroundColor: colors.primary, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10 },
  searchButtonText: { color: "#ffffff", fontWeight: "700" },
  sectionTitle: { fontSize: 20, fontWeight: "700", color: colors.text, marginTop: 6 },
  categoryItem: { marginRight: 16, alignItems: "center" },
  categoryCircle: { width: 70, height: 70, borderRadius: 35, borderWidth: 3, overflow: "hidden" },
  categoryImage: { width: "100%", height: "100%" },
  categoryText: { marginTop: 6, fontSize: 12, fontWeight: "600" },
  divider: { height: 1, backgroundColor: colors.border, marginTop: 12 },
  offerGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  offerCard: { width: "48%", borderRadius: 16, padding: 14, minHeight: 120, justifyContent: "space-between" },
  offerTitle: { fontSize: 20, fontWeight: "800", color: "#ffffff" },
  offerSub: { color: "#f3f4f6", marginTop: 4, fontSize: 12 },
  offerCodeBox: { borderWidth: 1.5, borderStyle: "dashed", borderColor: "rgba(255,255,255,0.8)", paddingVertical: 4, paddingHorizontal: 6, alignSelf: "flex-start", borderRadius: 6 },
  offerCode: { color: "#ffffff", fontSize: 11, fontWeight: "800", letterSpacing: 1 },
  card: { backgroundColor: "#ffffff", borderRadius: 16, overflow: "hidden", borderWidth: 1, borderColor: colors.cardBorder, marginTop: 12 },
  cardImage: { width: "100%", height: 160 },
  cardImageFallback: { width: "100%", height: 160, alignItems: "center", justifyContent: "center", backgroundColor: "#fff7ed" },
  cardFallbackText: { fontSize: 48, fontWeight: "800", color: colors.primary },
  cardBody: { padding: 12 },
  cardRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  cardTitle: { fontSize: 16, fontWeight: "700", color: colors.text, flex: 1, marginRight: 8 },
  vegBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, borderWidth: 1 },
  veg: { backgroundColor: "#f0fdf4", borderColor: "#bbf7d0" },
  nonVeg: { backgroundColor: "#fef2f2", borderColor: "#fecaca" },
  vegText: { fontSize: 10, fontWeight: "700" },
  cardMeta: { marginTop: 6, fontSize: 11, color: "#374151", backgroundColor: "#f3f4f6", alignSelf: "flex-start", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  cardSub: { color: colors.muted, marginTop: 6 },
  cardCity: { color: colors.lightText, marginTop: 4, fontSize: 12 },
  empty: { color: colors.muted, marginTop: 8 },
});
