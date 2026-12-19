import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="booking" options={{ title: 'Book a table' }} />
      <Stack.Screen name="dish/[id]" options={{ title: 'Dish details' }} />
    </Stack>
  );
}
