import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { listings } from "../../data/mockData";

const types = ["All", "Sell", "Auction", "Exchange", "Rent"];

function getPrice(item) {
  if (item.type === "sell") return "Rs " + item.price;
  if (item.type === "auction") return "Starts Rs " + item.startingPrice;
  if (item.type === "rent") return "Rs " + item.pricePerDay + " / day";
  return "Wants: " + item.wantedItem;
}

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <TextInput style={styles.search} placeholder="Search listings" />

      <View style={styles.chipRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {types.map((t, i) => (
            <View key={t} style={[styles.chip, i === 0 && styles.chipOn]}>
              <Text style={[styles.chipText, i === 0 && styles.chipTextOn]}>{t}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={listings}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.gap} />}
        contentContainerStyle={{ paddingBottom: 90 }}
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
            <Text style={styles.price}>{getPrice(item)}</Text>
          </Pressable>
        )}
      />

      <Pressable style={styles.fab} onPress={() => router.push("/create-listing")}>
        <FontAwesome name="plus" size={22} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#EEF1F4", padding: 16 },
  search: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D5DAE0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 12,
  },
  chipRow: { height: 44, marginBottom: 4 },
  chip: {
    height: 38,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D5DAE0",
    backgroundColor: "#FFFFFF",
    marginRight: 8,
  },
  chipOn: { backgroundColor: "#18A999", borderColor: "#18A999" },
  chipText: { fontSize: 14, color: "#1B2027" },
  chipTextOn: { color: "#FFFFFF", fontWeight: "700" },
  row: { backgroundColor: "#FFFFFF", padding: 16, borderRadius: 10 },
  code: { fontSize: 12, color: "#6B7684" },
  title: { fontSize: 17, fontWeight: "700", color: "#1B2027" },
  price: { fontSize: 15, fontWeight: "700", color: "#18A999", marginTop: 6 },
  gap: { height: 10 },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#18A999",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
});
