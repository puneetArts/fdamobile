import React from "react";
import { StyleSheet, Text } from "react-native";
import Screen from "../components/Screen";

export default function HelpScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Help & Support</Text>
      <Text>For assistance, contact support@foodapp.com</Text>
      <Text>FAQ, refunds, and order issues will appear here.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: "#0F172A" },
});
