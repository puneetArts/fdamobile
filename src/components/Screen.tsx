import React, { ReactNode } from "react";
import { SafeAreaView, ScrollView, StyleSheet, ViewStyle } from "react-native";
import { colors, spacing } from "../theme";

export default function Screen({ children, backgroundColor }: { children: ReactNode; backgroundColor?: string }) {
  return (
    <SafeAreaView style={[styles.safe, backgroundColor ? { backgroundColor } : null]}>
      <ScrollView contentContainerStyle={styles.container}>{children}</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.screen, gap: 12, flexGrow: 1 },
});
