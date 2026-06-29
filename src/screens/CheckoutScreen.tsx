import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { useCartStore } from "../store/cartStore";
import { createOnlineOrder, placeCodOrder } from "../services/orders";
import { useNavigation } from "@react-navigation/native";
import { v4 as uuidv4 } from "uuid";
import { colors } from "../theme";

export default function CheckoutScreen() {
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<any>();

  const restaurantId = useCartStore((s) => s.restaurantId);
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);

  const payload = {
    restaurantId: restaurantId || "",
    items: items.map((i) => ({ itemId: i.id, qty: i.qty })),
    deliveryAddress: { street, city, state, pincode },
    idempotencyKey: uuidv4(),
  };

  const handleOrder = async (type: "cod" | "online") => {
    try {
      setLoading(true);
      if (type === "cod") {
        await placeCodOrder(payload);
      } else {
        await createOnlineOrder(payload);
      }
      clearCart();
      Alert.alert("Success", "Order placed successfully");
      navigation.navigate("Orders");
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Text style={styles.title}>Delivery Address</Text>
      <TextInput style={styles.input} placeholder="Street" placeholderTextColor="#9ca3af" value={street} onChangeText={setStreet} />
      <TextInput style={styles.input} placeholder="City" placeholderTextColor="#9ca3af" value={city} onChangeText={setCity} />
      <TextInput style={styles.input} placeholder="State" placeholderTextColor="#9ca3af" value={state} onChangeText={setState} />
      <TextInput style={styles.input} placeholder="Pincode" placeholderTextColor="#9ca3af" value={pincode} onChangeText={setPincode} keyboardType="number-pad" />

      <View style={styles.actions}>
        <PrimaryButton label={loading ? "Placing..." : "Cash on Delivery"} onPress={() => handleOrder("cod")} disabled={loading || !restaurantId} />
        <PrimaryButton label={loading ? "Placing..." : "Pay Online"} onPress={() => handleOrder("online")} disabled={loading || !restaurantId} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: colors.text },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#ffffff",
    color: "#111827",
  },
  actions: { gap: 10, marginTop: 12 },
});
