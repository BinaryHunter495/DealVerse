import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";

const types = ["Sell", "Auction", "Exchange", "Rent"];
const categories = ["Books", "Electronics", "Furniture", "Sports", "Music", "Events", "Tools", "Other"];

export default function CreateListing() {
  const router = useRouter();
  const [type, setType] = useState("Sell");

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Type</Text>
      <View style={styles.wrap}>
        {types.map((t) => (
          <Pressable key={t} style={[styles.chip, type === t && styles.chipOn]} onPress={() => setType(t)}>
            <Text style={[styles.chipText, type === t && styles.chipTextOn]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} placeholder="What are you posting?" />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Condition, details..."
        multiline
        textAlignVertical="top"
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.wrap}>
        {categories.map((c, i) => (
          <View key={c} style={[styles.chip, i === 0 && styles.chipOn]}>
            <Text style={[styles.chipText, i === 0 && styles.chipTextOn]}>{c}</Text>
          </View>
        ))}
      </View>

      {type === "Sell" && (
        <>
          <Text style={styles.label}>Price (Rs)</Text>
          <TextInput style={styles.input} placeholder="1500" keyboardType="numeric" />
        </>
      )}

      {type === "Auction" && (
        <>
          <Text style={styles.label}>Starting price (Rs)</Text>
          <TextInput style={styles.input} placeholder="5000" keyboardType="numeric" />
          <Text style={styles.label}>End date</Text>
          <TextInput style={styles.input} placeholder="YYYY-MM-DD" autoCapitalize="none" />
        </>
      )}

      {type === "Exchange" && (
        <>
          <Text style={styles.label}>What do you want in return?</Text>
          <TextInput style={styles.input} placeholder="Keyboard or Ukulele" />
        </>
      )}

      {type === "Rent" && (
        <>
          <Text style={styles.label}>Price per day (Rs)</Text>
          <TextInput style={styles.input} placeholder="500" keyboardType="numeric" />
          <Text style={styles.label}>Security deposit (Rs), optional</Text>
          <TextInput style={styles.input} placeholder="1000" keyboardType="numeric" />
        </>
      )}

      <Text style={styles.label}>Photos (up to 3)</Text>
      <View style={styles.photoBox}>
        <Text style={styles.photoText}>+ Add photos</Text>
      </View>

      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Post</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#EEF1F4" },
  content: { padding: 16, paddingBottom: 40 },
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
  multiline: { minHeight: 100 },
  wrap: { flexDirection: "row", flexWrap: "wrap" },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D5DAE0",
    backgroundColor: "#FFFFFF",
    marginRight: 8,
    marginBottom: 8,
  },
  chipOn: { backgroundColor: "#18A999", borderColor: "#18A999" },
  chipText: { fontSize: 14, color: "#1B2027" },
  chipTextOn: { color: "#FFFFFF", fontWeight: "700" },
  photoBox: {
    height: 90,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#18A999",
    justifyContent: "center",
    alignItems: "center",
  },
  photoText: { color: "#18A999", fontSize: 15, fontWeight: "700" },
  button: {
    backgroundColor: "#18A999",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
