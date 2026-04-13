import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { requestOTP, updateProfile, verifyOTP } from "../services/auth";
import { useAuthStore } from "../store/authStore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../navigation/types";
import { colors } from "../theme";

export default function SignupScreen({ navigation }: NativeStackScreenProps<AuthStackParamList, "Signup">) {
  const [step, setStep] = useState<"details" | "otp">("details");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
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
      const res = await verifyOTP(phone.trim(), otp.trim(), name.trim());
      const data = res.data?.data;
      if (!data?.user?.name) {
        await updateProfile(name.trim(), data?.accessToken);
        data.user.name = name.trim();
      }
      setAuth(data.user, data.accessToken, data.refreshToken);
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen backgroundColor="#f9fafb">
      <View style={styles.center}>
        <View style={styles.card}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.sub}>Already have an account? <Text style={styles.link} onPress={() => navigation.navigate("Login")}>Login</Text></Text>

          {step === "details" && (
            <View style={styles.form}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="John Doe"
                value={name}
                onChangeText={setName}
              />
              <Text style={styles.label}>Phone</Text>
              <TextInput
                style={styles.input}
                placeholder="+91 98765 43210"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
              <PrimaryButton label={loading ? "Sending..." : "Send OTP"} onPress={handleSendOtp} disabled={!name || !phone || loading} />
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
            </View>
          )}

          <Text style={styles.footnote}>By continuing, you agree to our Terms of Service & Privacy Policy.</Text>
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
  link: { color: colors.primary, fontWeight: "700" },
  footnote: { fontSize: 11, color: colors.lightText, marginTop: 16, textAlign: "center" },
});
