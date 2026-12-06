import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="listing/[id]" options={{ headerShown: true, title: "Listing" }} />
      <Stack.Screen name="create-listing" options={{ headerShown: true, title: "New Listing" }} />
    </Stack>
  );
}
