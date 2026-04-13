import React from "react";
import { StyleSheet, Text } from "react-native";
import Screen from "../components/Screen";

export default function PartnerScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Partner Dashboard</Text>
      <Text>Manage restaurant listings, menu items, and orders here.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: "#0F172A" },
});
