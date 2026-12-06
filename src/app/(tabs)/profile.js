import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { listings } from "../../data/mockData";

export default function Profile() {
  const router = useRouter();
  const mine = listings.filter((l) => l.ownerId === "u1");

  const header = (
    <View>
      <Text style={styles.heading}>Profile</Text>
      <Text style={styles.email}>ahmad@example.com</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} defaultValue="Ahmad Nadeem" />

      <Text style={styles.label}>Phone</Text>
      <TextInput style={styles.input} defaultValue="0300-1234567" keyboardType="phone-pad" />

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Save profile</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>My listings</Text>
    </View>
  );

  const footer = (
    <Pressable style={[styles.button, styles.danger]} onPress={() => router.replace("/sign-in")}>
      <Text style={styles.buttonText}>Logout</Text>
    </Pressable>
  );

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <FlatList
        style={styles.screen}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        data={mine}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        ItemSeparatorComponent={() => <View style={styles.gap} />}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() =>
              router.push({
                pathname: "/listing/[id]",
                params: { id: item.id },
              })
            }
          >
            <Text style={styles.code}>{item.type.toUpperCase()}  |  {item.category}</Text>
            <Text style={styles.title}>{item.title}</Text>
          </Pressable>
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: "#EEF1F4" },
  content: { padding: 16, paddingBottom: 40 },
  heading: { fontSize: 24, fontWeight: "700", color: "#1B2027" },
  email: { fontSize: 14, color: "#6B7684", marginBottom: 4 },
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
    marginTop: 20,
  },
  danger: { backgroundColor: "#D93025", marginTop: 24 },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#1B2027", marginTop: 28, marginBottom: 10 },
  row: { backgroundColor: "#FFFFFF", padding: 16, borderRadius: 10 },
  code: { fontSize: 12, color: "#6B7684" },
  title: { fontSize: 17, fontWeight: "700", color: "#1B2027" },
  gap: { height: 10 },
});
