import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { COLORS } from "../src/constants/THEME";
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: COLORS.white,
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Gold Booking" }} />
        <Stack.Screen name="book" options={{ title: "Book gold" }} />
        <Stack.Screen name="passbook" options={{ title: "Passbook" }} />
      </Stack>
    </>
  );
}
