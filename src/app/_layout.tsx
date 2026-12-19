import { Stack } from 'expo-router';

import { BookingDraftProvider } from '@/context/booking-draft-context';

export default function RootLayout() {
  return (
    <BookingDraftProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="booking" options={{ title: 'Book a table' }} />
        <Stack.Screen name="dish/[id]" options={{ title: 'Dish details' }} />
        <Stack.Screen name="pre-order" options={{ title: 'Pre-order' }} />
        <Stack.Screen name="booking-review" options={{ title: 'Review booking' }} />
        <Stack.Screen name="booking-confirmation" options={{ title: 'Booking confirmed' }} />
      </Stack>
    </BookingDraftProvider>
  );
}
