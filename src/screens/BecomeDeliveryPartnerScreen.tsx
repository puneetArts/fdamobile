import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

export default function BecomeDeliveryPartnerScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Delivery Partner App</Text>
      <Text style={styles.sub}>Download the dedicated delivery app to register and start delivering.</Text>

      <View style={styles.qrCard}>
        <View style={styles.qrBox}>
          <Text style={styles.qrText}>QR</Text>
        </View>
        <Text style={styles.qrHint}>Scan to install the Delivery Partner app</Text>
      </View>

      <View style={styles.noteBox}>
        <Text style={styles.noteTitle}>Note</Text>
        <Text style={styles.noteText}>Registration happens only in the Delivery Partner app.</Text>
      </View>

      <PrimaryButton label="Play Store Link (Coming Soon)" onPress={() => {}} disabled />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: colors.text },
  sub: { color: colors.muted, marginTop: 6 },
  qrCard: { backgroundColor: "#ffffff", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.cardBorder, alignItems: "center", gap: 10, marginTop: 10 },
  qrBox: { width: 140, height: 140, borderRadius: 12, borderWidth: 2, borderStyle: "dashed", borderColor: colors.border, alignItems: "center", justifyContent: "center", backgroundColor: colors.primarySoft },
  qrText: { fontSize: 24, fontWeight: "800", color: colors.primary },
  qrHint: { color: colors.muted },
  noteBox: { backgroundColor: colors.primarySoft, padding: 12, borderRadius: 12, marginTop: 6 },
  noteTitle: { fontWeight: "700", color: colors.primary },
  noteText: { color: colors.text },
});
