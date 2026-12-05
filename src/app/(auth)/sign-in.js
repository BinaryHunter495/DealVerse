import { Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { Link, useRouter } from "expo-router";

export default function SignIn() {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.logo}>DealVerse</Text>
      <Text style={styles.tag}>Sell, auction, exchange and rent</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        secureTextEntry
        autoCapitalize="none"
      />

      <Pressable style={styles.button} onPress={() => router.replace("/home")}>
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>

      <Link href="/sign-up" style={styles.link}>
        Don't have an account? Register
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#EEF1F4" },
  content: { padding: 16, paddingTop: 80 },
  logo: { fontSize: 34, fontWeight: "800", color: "#18A999", textAlign: "center" },
  tag: { textAlign: "center", color: "#6B7684", marginBottom: 24, marginTop: 4 },
  label: { fontSize: 14, fontWeight: "600", color: "#4A535F", marginTop: 14, marginBottom: 6 },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D5DAE0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: "#1B2027",
  },
  button: {
    backgroundColor: "#18A999",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  link: { color: "#1B6AC6", fontSize: 15, textAlign: "center", marginTop: 18 },
});
