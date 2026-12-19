import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { BookingDraftProvider } from '@/context/booking-draft-context';
import { ThemeProvider, useTheme } from '@/context/theme-context';

export default function RootLayout() {
  return (
    <BookingDraftProvider>
      <ThemeProvider>
        <ThemedStack />
      </ThemeProvider>
    </BookingDraftProvider>
  );
}

function ThemedStack() {
  const { theme, themeId } = useTheme();
  return (
    <>
      <StatusBar style={themeId.endsWith('-dark') ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: theme.bg },
          headerStyle: { backgroundColor: theme.bg },
          headerTintColor: theme.primary,
          headerTitleStyle: { color: theme.text },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="booking" options={{ title: 'Book a table' }} />
        <Stack.Screen name="dish/[id]" options={{ title: 'Dish details' }} />
        <Stack.Screen name="pre-order" options={{ title: 'Pre-order' }} />
        <Stack.Screen name="booking-review" options={{ title: 'Review booking' }} />
        <Stack.Screen name="booking-confirmation" options={{ title: 'Booking confirmed' }} />
      </Stack>
    </>
  );
}
