import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Deals() {
  const [tab, setTab] = useState("received");

  return (
    <View style={styles.screen}>
      <View style={styles.tabs}>
        <Pressable style={[styles.tab, tab === "received" && styles.tabOn]} onPress={() => setTab("received")}>
          <Text style={[styles.tabText, tab === "received" && styles.tabTextOn]}>Received</Text>
        </Pressable>
        <Pressable style={[styles.tab, tab === "sent" && styles.tabOn]} onPress={() => setTab("sent")}>
          <Text style={[styles.tabText, tab === "sent" && styles.tabTextOn]}>Sent</Text>
        </Pressable>
      </View>

      {tab === "received" ? (
        <ScrollView>
          <View style={styles.card}>
            <View style={styles.top}>
              <Text style={styles.code}>Rent request</Text>
              <Text style={[styles.status, { color: "#ED6C02" }]}>PENDING</Text>
            </View>
            <Text style={styles.title}>Camping Tent</Text>
            <Text style={styles.detail}>2026-12-15 to 2026-12-17  |  Rs 2400</Text>
            <Text style={styles.detail}>From: Sara Khan</Text>
            <View style={styles.actions}>
              <Pressable style={[styles.button, styles.approve]} onPress={() => Alert.alert("Approved")}>
                <Text style={styles.buttonText}>Approve</Text>
              </Pressable>
              <Pressable style={[styles.button, styles.reject]} onPress={() => Alert.alert("Rejected")}>
                <Text style={styles.buttonText}>Reject</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.top}>
              <Text style={styles.code}>Exchange offer</Text>
              <Text style={[styles.status, { color: "#ED6C02" }]}>PENDING</Text>
            </View>
            <Text style={styles.title}>Old Smartphone</Text>
            <Text style={styles.detail}>Offered: Gaming Mouse</Text>
            <Text style={styles.detail}>From: Hamza Malik</Text>
            <View style={styles.actions}>
              <Pressable style={[styles.button, styles.approve]} onPress={() => Alert.alert("Approved")}>
                <Text style={styles.buttonText}>Approve</Text>
              </Pressable>
              <Pressable style={[styles.button, styles.reject]} onPress={() => Alert.alert("Rejected")}>
                <Text style={styles.buttonText}>Reject</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.top}>
              <Text style={styles.code}>Bid</Text>
            </View>
            <Text style={styles.title}>Canon DSLR Camera</Text>
            <Text style={styles.detail}>Rs 38500 by Hamza Malik</Text>
          </View>
        </ScrollView>
      ) : (
        <ScrollView>
          <View style={styles.card}>
            <View style={styles.top}>
              <Text style={styles.code}>Rent request</Text>
              <Text style={[styles.status, { color: "#2E7D32" }]}>APPROVED</Text>
            </View>
            <Text style={styles.title}>Power Drill Set</Text>
            <Text style={styles.detail}>2026-12-10 to 2026-12-11  |  Rs 1000</Text>
            <View style={styles.contact}>
              <Text style={styles.contactText}>Sara Khan: 0302-5556667</Text>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.top}>
              <Text style={styles.code}>Rent request</Text>
              <Text style={[styles.status, { color: "#ED6C02" }]}>PENDING</Text>
            </View>
            <Text style={styles.title}>Party Speaker</Text>
            <Text style={styles.detail}>2026-12-20 to 2026-12-22  |  Rs 4500</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.top}>
              <Text style={styles.code}>Exchange offer</Text>
              <Text style={[styles.status, { color: "#D93025" }]}>REJECTED</Text>
            </View>
            <Text style={styles.title}>Guitar (Acoustic)</Text>
            <Text style={styles.detail}>I offered: Scientific Calculator</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.top}>
              <Text style={styles.code}>Bid</Text>
              <Text style={[styles.status, { color: "#D93025" }]}>OUTBID</Text>
            </View>
            <Text style={styles.title}>Mountain Bike</Text>
            <Text style={styles.detail}>My bid: Rs 16500</Text>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#EEF1F4", padding: 16 },
  tabs: { flexDirection: "row", marginBottom: 12 },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D5DAE0",
    backgroundColor: "#FFFFFF",
  },
  tabOn: { backgroundColor: "#18A999", borderColor: "#18A999" },
  tabText: { fontSize: 15, color: "#1B2027" },
  tabTextOn: { color: "#FFFFFF", fontWeight: "700" },
  card: { backgroundColor: "#FFFFFF", padding: 16, borderRadius: 10, marginBottom: 10 },
  top: { flexDirection: "row", justifyContent: "space-between" },
  code: { fontSize: 12, color: "#6B7684" },
  status: { fontSize: 12, fontWeight: "700" },
  title: { fontSize: 17, fontWeight: "700", color: "#1B2027", marginTop: 2 },
  detail: { fontSize: 14, color: "#4A535F", marginTop: 4 },
  actions: { flexDirection: "row", marginTop: 12 },
  contact: { marginTop: 12, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: "#E0E0E0" },
  contactText: { fontSize: 15, fontWeight: "600", color: "#1B2027" },
  button: {
    flex: 1,
    backgroundColor: "#18A999",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 8,
  },
  approve: { marginRight: 8 },
  reject: { backgroundColor: "#D93025" },
  buttonText: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" },
});