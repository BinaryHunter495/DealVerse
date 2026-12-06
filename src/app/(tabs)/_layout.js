import { FontAwesome } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#18A999" }}>
      <Tabs.Screen name="home" options={{
        title: "DealVerse",
        tabBarLabel: "Home",
        tabBarIcon: ({ color }) => <FontAwesome name="home" size={22} color={color} />,
      }} />
      <Tabs.Screen name="deals" options={{
        title: "My Deals",
        tabBarIcon: ({ color }) => <FontAwesome name="exchange" size={22} color={color} />,
      }} />
      <Tabs.Screen name="profile" options={{
        title: "Profile",
        tabBarIcon: ({ color }) => <FontAwesome name="user" size={22} color={color} />,
      }} />
    </Tabs>
  );
}
