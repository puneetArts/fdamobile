import React, { useRef, useState } from "react";
import { Alert, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Screen from "../components/Screen";
import PrimaryButton from "../components/PrimaryButton";
import { requestOTP, updateProfile, verifyOTP } from "../services/auth";
import { useAuthStore } from "../store/authStore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../navigation/types";
import { colors } from "../theme";

const COUNTRY_CODES = [
  { code: "+91", label: "India" },
  { code: "+1", label: "USA" },
  { code: "+44", label: "UK" },
  { code: "+61", label: "Australia" },
];

function OtpBoxes({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const refs = useRef<Array<TextInput | null>>([]);

  const setDigit = (idx: number, digit: string) => {
    const next = [...value];
    next[idx] = digit;
    onChange(next);
    if (digit && idx < 5) refs.current[idx + 1]?.focus();
  };

  return (
    <View style={styles.otpRow}>
      {value.map((d, idx) => (
        <TextInput
          key={idx}
          ref={(r) => (refs.current[idx] = r)}
          style={styles.otpBox}
          keyboardType="number-pad"
          maxLength={1}
          value={d}
          placeholder="•"
          placeholderTextColor="#cbd5e1"
          onChangeText={(t) => setDigit(idx, t.replace(/[^0-9]/g, ""))}
          onKeyPress={({ nativeEvent }) => {
            if (nativeEvent.key === "Backspace" && !value[idx] && idx > 0) {
              refs.current[idx - 1]?.focus();
            }
          }}
        />
      ))}
    </View>
  );
}

export default function LoginScreen({ navigation }: NativeStackScreenProps<AuthStackParamList, "Login">) {
  const [step, setStep] = useState<"phone" | "otp" | "name">("phone");
  const [phone, setPhone] = useState("");
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [name, setName] = useState("");
  const [pendingAuth, setPendingAuth] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState(COUNTRY_CODES[0]);
  const [showCodes, setShowCodes] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);

  const handleSendOtp = async () => {
    try {
      setLoading(true);
      await requestOTP(`${code.code}${phone.trim()}`);
      setStep("otp");
    } catch (e: any) {
      Alert.alert("Error", e?.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    const otp = otpDigits.join("");
    try {
      setLoading(true);
      const res = await verifyOTP(`${code.code}${phone.trim()}`, otp.trim());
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
    <Screen backgroundColor="#f9fafb" showAccent={false}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Hungry?</Text>
        <Text style={styles.bannerSub}>Fresh food delivered fast.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>
          {step === "phone" ? "Login" : step === "otp" ? "Enter OTP" : "What's your name?"}
        </Text>
        <Text style={styles.sub}>
          {step === "phone" && "We'll send a one-time password to your phone."}
          {step === "otp" && `OTP sent to ${code.code} ${phone}.`}
          {step === "name" && "Just one more step — tell us your name."}
        </Text>

        {step === "phone" && (
          <View style={styles.form}>
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.phoneRow}>
              <Pressable style={styles.codePicker} onPress={() => setShowCodes(true)}>
                <Text style={styles.codeText}>{code.code}</Text>
                <Text style={styles.codeArrow}>▼</Text>
              </Pressable>
              <TextInput
                style={styles.phoneInput}
                placeholder="98765 43210"
                placeholderTextColor="#9ca3af"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>
            <PrimaryButton label={loading ? "Sending..." : "Continue"} onPress={handleSendOtp} disabled={!phone || loading} />
            <Text style={styles.terms}>By continuing, you agree to our Terms & Conditions.</Text>
          </View>
        )}

        {step === "otp" && (
          <View style={styles.form}>
            <Text style={styles.label}>One-Time Password</Text>
            <OtpBoxes value={otpDigits} onChange={setOtpDigits} />
            <PrimaryButton label={loading ? "Verifying..." : "Verify OTP"} onPress={handleVerify} disabled={otpDigits.join("").length !== 6 || loading} />
            <Text style={styles.link} onPress={() => { setStep("phone"); setOtpDigits(["", "", "", "", "", ""]); }}>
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
              placeholderTextColor="#9ca3af"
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

      <Modal visible={showCodes} transparent animationType="fade">
        <Pressable style={styles.modalBackdrop} onPress={() => setShowCodes(false)}>
          <View style={styles.modalCard}>
            {COUNTRY_CODES.map((c) => (
              <Pressable key={c.code} style={styles.modalRow} onPress={() => { setCode(c); setShowCodes(false); }}>
                <Text style={styles.modalText}>{c.label} ({c.code})</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 18,
    minHeight: 120,
    justifyContent: "center",
  },
  bannerTitle: { color: "#ffffff", fontSize: 24, fontWeight: "800" },
  bannerSub: { color: "#ffffff", marginTop: 4 },
  card: { backgroundColor: "#ffffff", borderRadius: 18, padding: 20, borderWidth: 1, borderColor: colors.cardBorder },
  title: { fontSize: 22, fontWeight: "800", color: colors.text },
  sub: { fontSize: 13, color: colors.muted, marginTop: 6 },
  form: { marginTop: 14, gap: 10 },
  label: { fontSize: 12, fontWeight: "700", color: "#374151" },
  input: { borderWidth: 1, borderColor: "#d1d5db", borderRadius: 10, padding: 12, backgroundColor: "#ffffff", color: "#111827" },
  phoneRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  codePicker: { borderWidth: 1, borderColor: "#d1d5db", borderRadius: 10, paddingVertical: 10, paddingHorizontal: 10, flexDirection: "row", gap: 6, alignItems: "center" },
  codeText: { fontWeight: "700", color: colors.text },
  codeArrow: { color: colors.muted, fontSize: 10 },
  phoneInput: { flex: 1, borderWidth: 1, borderColor: "#d1d5db", borderRadius: 10, padding: 12, backgroundColor: "#ffffff", color: "#111827" },
  otpRow: { flexDirection: "row", gap: 8, justifyContent: "space-between" },
  otpBox: { flex: 1, borderWidth: 1, borderColor: "#d1d5db", borderRadius: 10, paddingVertical: 12, textAlign: "center", fontSize: 18, fontWeight: "700" },
  terms: { fontSize: 11, color: colors.lightText },
  footer: { flexDirection: "row", gap: 6, marginTop: 14, alignItems: "center" },
  footerText: { color: colors.muted },
  link: { color: colors.primary, fontWeight: "700" },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)", justifyContent: "center", padding: 24 },
  modalCard: { backgroundColor: "#ffffff", borderRadius: 12, overflow: "hidden" },
  modalRow: { padding: 14, borderBottomWidth: 1, borderBottomColor: colors.cardBorder },
  modalText: { color: colors.text, fontWeight: "600" },
});
