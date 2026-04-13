import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { requestOTP, updateProfile, verifyOTP } from "../services/auth";
import { useAuthStore } from "../store/authStore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../navigation/types";
import { colors } from "../theme";

export default function LoginScreen({ navigation }: NativeStackScreenProps<AuthStackParamList, "Login">) {
  const [step, setStep] = useState<"phone" | "otp" | "name">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [pendingAuth, setPendingAuth] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);

  const handleSendOtp = async () => {
    try {
      setLoading(true);
      await requestOTP(phone.trim());
      setStep("otp");
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    try {
      setLoading(true);
      const res = await verifyOTP(phone.trim(), otp.trim());
      const data = res.data?.data;
      if (!data?.user?.name) {
        setPendingAuth(data);
        setStep("name");
        return;
      }
      setAuth(data.user, data.accessToken, data.refreshToken);
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveName = async () => {
    try {
      setLoading(true);
      await updateProfile(name.trim(), pendingAuth?.accessToken);
      const updated = { ...pendingAuth.user, name: name.trim() };
      setAuth(updated, pendingAuth.accessToken, pendingAuth.refreshToken);
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Failed to save name");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen backgroundColor="#f9fafb">
      <View style={styles.center}>
        <View style={styles.card}>
          <Text style={styles.title}>
            {step === "phone" ? "Login" : step === "otp" ? "Enter OTP" : "What's your name?"}
          </Text>
          <Text style={styles.sub}>
            {step === "phone" && "We'll send a one-time password to your phone."}
            {step === "otp" && `OTP sent to ${phone}.`}
            {step === "name" && "Just one more step — tell us your name."}
          </Text>

          {step === "phone" && (
            <View style={styles.form}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                placeholder="+91 98765 43210"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
              <PrimaryButton label={loading ? "Sending..." : "Send OTP"} onPress={handleSendOtp} disabled={!phone || loading} />
            </View>
          )}

          {step === "otp" && (
            <View style={styles.form}>
              <Text style={styles.label}>One-Time Password</Text>
              <TextInput
                style={[styles.input, styles.otp]}
                placeholder="6-digit OTP"
                keyboardType="number-pad"
                value={otp}
                onChangeText={setOtp}
                maxLength={6}
              />
              <PrimaryButton label={loading ? "Verifying..." : "Verify OTP"} onPress={handleVerify} disabled={!otp || loading} />
              <Text style={styles.link} onPress={() => { setStep("phone"); setOtp(""); }}>
                ← Change phone number
              </Text>
            </View>
          )}

          {step === "name" && (
            <View style={styles.form}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Rahul Sharma"
                value={name}
                onChangeText={setName}
              />
              <PrimaryButton label={loading ? "Saving..." : "Continue"} onPress={handleSaveName} disabled={!name || loading} />
            </View>
          )}

          <View style={styles.footer}>
            <Text style={styles.footerText}>New here?</Text>
            <Text style={styles.link} onPress={() => navigation.navigate("Signup")}>
              Create account
            </Text>
          </View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center" },
  card: { backgroundColor: "#ffffff", borderRadius: 18, padding: 20, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  title: { fontSize: 22, fontWeight: "800", color: colors.text },
  sub: { fontSize: 13, color: colors.muted, marginTop: 6 },
  form: { marginTop: 14, gap: 10 },
  label: { fontSize: 12, fontWeight: "700", color: "#374151" },
  input: { borderWidth: 1, borderColor: "#d1d5db", borderRadius: 10, padding: 12, backgroundColor: "#ffffff", color: "#111827" },
  otp: { textAlign: "center", letterSpacing: 4, fontSize: 18 },
  footer: { flexDirection: "row", gap: 6, marginTop: 14, alignItems: "center" },
  footerText: { color: colors.muted },
  link: { color: colors.primary, fontWeight: "700" },
});
