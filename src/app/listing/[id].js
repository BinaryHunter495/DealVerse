import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { listings } from "../../data/mockData";

export default function ListingDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const listing = listings.find((l) => l.id === id);

  if (!listing) {
    return (
      <View style={styles.screen}>
        <Text style={styles.msg}>No listing with the id {id}.</Text>
      </View>
    );
  }

  const isOwner = listing.ownerId === "u1";
  const myListings = listings.filter((l) => l.ownerId === "u1" && l.id !== listing.id);

  let price = "";
  if (listing.type === "sell") price = "Rs " + listing.price;
  if (listing.type === "auction") price = "Starts Rs " + listing.startingPrice;
  if (listing.type === "rent") price = "Rs " + listing.pricePerDay + " / day";
  if (listing.type === "exchange") price = "Wants: " + listing.wantedItem;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: listing.title }} />

      <View style={styles.noPhoto}>
        <Text style={styles.msgSmall}>Photo</Text>
      </View>

      <Text style={styles.code}>{listing.type.toUpperCase()}  |  {listing.category}</Text>
      <Text style={styles.title}>{listing.title}</Text>
      <Text style={styles.price}>{price}</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Owner</Text>
          <Text style={styles.value}>{listing.ownerName}</Text>
        </View>
        {listing.type === "auction" && (
          <View style={styles.row}>
            <Text style={styles.label}>Ends on</Text>
            <Text style={styles.value}>{listing.endsAt.slice(0, 10)}</Text>
          </View>
        )}
        {listing.type === "rent" && (
          <View style={styles.row}>
            <Text style={styles.label}>Security deposit</Text>
            <Text style={styles.value}>Rs {listing.deposit}</Text>
          </View>
        )}
      </View>

      <Text style={styles.sectionTitle}>Description</Text>
      <Text style={styles.body}>{listing.description}</Text>

      {isOwner && (
        <View style={styles.box}>
          <Text style={styles.sectionTitle}>This is your listing</Text>
          <Pressable style={styles.button} onPress={() => router.push("/create-listing")}>
            <Text style={styles.buttonText}>Edit</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.danger]} onPress={() => router.back()}>
            <Text style={styles.buttonText}>Delete</Text>
          </Pressable>
        </View>
      )}

      {!isOwner && listing.type === "auction" && (
        <View style={styles.box}>
          <Text style={styles.sectionTitle}>Bidding</Text>
          <Text style={styles.body}>Highest bid: Rs {listing.startingPrice + 3500}</Text>
          <TextInput style={styles.input} placeholder="Your bid amount" keyboardType="numeric" />
          <Pressable style={styles.button} onPress={() => router.push("/deals")}>
            <Text style={styles.buttonText}>Place Bid</Text>
          </Pressable>
        </View>
      )}

      {!isOwner && listing.type === "exchange" && (
        <View style={styles.box}>
          <Text style={styles.sectionTitle}>Send an offer</Text>
          <Text style={styles.body}>Pick one of your listings:</Text>
          {myListings.map((l) => (
            <View key={l.id} style={styles.pick}>
              <Text style={styles.pickText}>{l.title}</Text>
            </View>
          ))}
          <Pressable style={styles.button} onPress={() => router.push("/deals")}>
            <Text style={styles.buttonText}>Send Offer</Text>
          </Pressable>
        </View>
      )}

      {!isOwner && listing.type === "rent" && (
        <View style={styles.box}>
          <Text style={styles.sectionTitle}>Request to rent</Text>
          <Text style={styles.inputLabel}>Start date</Text>
          <TextInput style={styles.input} placeholder="YYYY-MM-DD" autoCapitalize="none" />
          <Text style={styles.inputLabel}>End date</Text>
          <TextInput style={styles.input} placeholder="YYYY-MM-DD" autoCapitalize="none" />
          <Text style={styles.total}>3 days x Rs {listing.pricePerDay} = Rs {3 * listing.pricePerDay}</Text>
          <Pressable style={styles.button} onPress={() => router.push("/deals")}>
            <Text style={styles.buttonText}>Request</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#EEF1F4" },
  content: { padding: 16, paddingBottom: 40 },
  msg: { textAlign: "center", marginTop: 40, fontSize: 15, color: "#6B7684" },
  msgSmall: { color: "#6B7684", fontSize: 14 },
  noPhoto: {
    height: 160,
    borderRadius: 10,
    backgroundColor: "#D5DAE0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  code: { fontSize: 12, color: "#6B7684" },
  title: { fontSize: 24, fontWeight: "700", color: "#1B2027", marginBottom: 4 },
  price: { fontSize: 18, fontWeight: "700", color: "#18A999", marginBottom: 14 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 10, padding: 16, marginBottom: 16 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E0E0E0",
  },
  label: { fontSize: 15, color: "#6B7684" },
  value: { fontSize: 15, fontWeight: "600", color: "#1B2027" },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#1B2027", marginBottom: 8 },
  body: { fontSize: 15, color: "#4A535F", lineHeight: 22, marginBottom: 8 },
  box: { backgroundColor: "#FFFFFF", borderRadius: 10, padding: 16, marginTop: 16 },
  inputLabel: { fontSize: 14, fontWeight: "600", color: "#4A535F", marginTop: 10, marginBottom: 6 },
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
  total: { fontSize: 15, fontWeight: "700", color: "#1B2027", marginTop: 12 },
  button: {
    backgroundColor: "#18A999",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 14,
  },
  danger: { backgroundColor: "#D93025" },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  pick: { borderWidth: 1, borderColor: "#D5DAE0", borderRadius: 10, padding: 12, marginTop: 8 },
  pickText: { fontSize: 15, color: "#1B2027" },
});