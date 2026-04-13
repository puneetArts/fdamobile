import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { useCartStore } from "../store/cartStore";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { colors } from "../theme";

export default function CartScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.totalAmount());
  const increment = useCartStore((s) => s.incrementItem);
  const decrement = useCartStore((s) => s.decrementItem);

  return (
    <Screen>
      <Text style={styles.title}>Your Cart</Text>
      {items.length === 0 ? (
        <Text style={styles.empty}>Cart is empty</Text>
      ) : (
        items.map((item) => (
          <View style={styles.row} key={item.id}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>{item.name}</Text>
              <Text style={styles.itemSub}>₹{(item.price / 100).toFixed(0)}</Text>
            </View>
            <View style={styles.qty}>
              <Text style={styles.qtyButton} onPress={() => decrement(item.id)}>-</Text>
              <Text>{item.qty}</Text>
              <Text style={styles.qtyButton} onPress={() => increment(item.id)}>+</Text>
            </View>
          </View>
        ))
      )}

      {items.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>Total: ₹{(total / 100).toFixed(0)}</Text>
          <PrimaryButton label="Go to Checkout" onPress={() => navigation.navigate("Checkout")} />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: colors.text },
  empty: { color: colors.muted },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#ffffff", borderRadius: 12, padding: 12, marginTop: 10, borderWidth: 1, borderColor: colors.cardBorder },
  itemInfo: { flex: 1 },
  itemTitle: { fontWeight: "600", color: colors.text },
  itemSub: { color: colors.muted },
  qty: { flexDirection: "row", alignItems: "center", gap: 10 },
  qtyButton: { fontSize: 18, fontWeight: "700", color: colors.primary },
  footer: { marginTop: 16, gap: 10 },
  total: { fontSize: 16, fontWeight: "600" },
});
