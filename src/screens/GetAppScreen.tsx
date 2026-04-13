import React from "react";
import { StyleSheet, Text } from "react-native";
import Screen from "../components/Screen";

export default function GetAppScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Get the App</Text>
      <Text>Share this app with your friends and family.</Text>
      <Text>Invite codes and referral rewards will appear here.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", color: "#0F172A" },
});
