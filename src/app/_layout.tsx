import { Stack } from "expo-router";

export default function TabLayout() {
  //return <Slot />;
  //return <Stack />;
  return (
    <Stack screenOptions={{ headerBackButtonDisplayMode: "minimal" }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
