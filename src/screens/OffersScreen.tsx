import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import { offers } from "../data/offers";
import { colors } from "../theme";

export default function OffersScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Best Offers For You</Text>
      <Text style={styles.sub}>Use these promo codes at checkout to save big.</Text>
      <View style={styles.grid}>
        {offers.map((offer) => (
          <View key={offer.id} style={[styles.card, { backgroundColor: offer.color }]}> 
            <View>
              <Text style={styles.cardTitle}>{offer.title}</Text>
              <Text style={styles.cardSub}>{offer.subtitle}</Text>
            </View>
            <View style={styles.cardRow}>
              <View style={styles.codeBox}>
                <Text style={styles.codeText}>{offer.code}</Text>
              </View>
              <Text style={styles.validTill}>Valid till 31 Dec 2025</Text>
            </View>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: colors.text },
  sub: { color: colors.muted, marginTop: 4 },
  grid: { marginTop: 12, gap: 12 },
  card: { borderRadius: 16, padding: 16, minHeight: 150, justifyContent: "space-between" },
  cardTitle: { fontSize: 22, fontWeight: "800", color: "#ffffff" },
  cardSub: { color: "#f3f4f6", marginTop: 4 },
  cardRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 12 },
  codeBox: { borderWidth: 1.5, borderStyle: "dashed", borderColor: "rgba(255,255,255,0.8)", paddingVertical: 4, paddingHorizontal: 8, borderRadius: 6 },
  codeText: { color: "#ffffff", fontSize: 12, fontWeight: "800", letterSpacing: 1 },
  validTill: { color: "#f3f4f6", fontSize: 11 },
});
