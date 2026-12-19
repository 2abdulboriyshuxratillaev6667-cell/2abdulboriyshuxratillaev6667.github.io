import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, Stack } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useBookingDraft, type Booking, type BookingDetails } from '@/context/booking-draft-context';
import { menuItems } from '@/data/menu-items';
import { useThemedStyles } from '@/context/themed-styles';

const BOOKINGS_STORAGE_KEY = '@silk-road-kitchen/bookings';

function formatPriceUzs(priceUzs: number) {
  return `${priceUzs.toLocaleString('en-US')} UZS`;
}

function createBooking(bookingDetails: BookingDetails, preOrderItems: Booking['preOrderItems']): Booking {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    guestName: bookingDetails.guestName,
    phone: bookingDetails.contact,
    date: bookingDetails.date,
    time: bookingDetails.time,
    partySize: bookingDetails.partySize,
    preOrderItems: preOrderItems.map((item) => ({ ...item })),
    createdAt: new Date().toISOString(),
  };
}

export default function BookingReviewScreen() {
  const styles = useThemedStyles(baseStyles);
  const { bookingDetails, preOrderItems, setConfirmedBooking } = useBookingDraft();
  const bookingForRetry = useRef<Booking | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  if (!bookingDetails) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen options={{ title: 'Review booking' }} />
        <View style={styles.content}>
          <Text style={styles.title}>Booking details are missing</Text>
          <Text style={styles.body}>Start with the booking form to continue.</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/booking')}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <Text style={styles.primaryButtonText}>Open booking form</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const currentBookingDetails = bookingDetails;

  const subtotalUzs = preOrderItems.reduce(
    (total, item) => total + item.quantity * item.unitPriceUzs,
    0,
  );

  async function confirmBooking() {
    if (isSaving) return;

    const booking = bookingForRetry.current ?? createBooking(currentBookingDetails, preOrderItems);
    bookingForRetry.current = booking;
    setIsSaving(true);
    setSaveError('');

    try {
      const savedBookingsJson = await AsyncStorage.getItem(BOOKINGS_STORAGE_KEY);
      const savedBookings: unknown = savedBookingsJson ? JSON.parse(savedBookingsJson) : [];
      if (!Array.isArray(savedBookings)) {
        throw new Error('Stored bookings are not a list.');
      }

      const otherBookings = savedBookings.filter(
        (savedBooking) =>
          typeof savedBooking !== 'object' ||
          savedBooking === null ||
          !('id' in savedBooking) ||
          savedBooking.id !== booking.id,
      );
      await AsyncStorage.setItem(
        BOOKINGS_STORAGE_KEY,
        JSON.stringify([...otherBookings, booking]),
      );
      setConfirmedBooking(booking);
      router.replace('/booking-confirmation');
    } catch {
      setSaveError('We could not save your booking. Please try again. Your details are still here.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: 'Review booking' }} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Review your booking</Text>
        <Text style={styles.body}>Check these details before saving your reservation.</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Guest and reservation</Text>
          <ReviewRow label="Guest name" value={bookingDetails.guestName} />
          <ReviewRow label="Phone" value={bookingDetails.contact} />
          <ReviewRow label="Date" value={bookingDetails.date} />
          <ReviewRow label="Time" value={bookingDetails.time} />
          <ReviewRow label="Party size" value={`${bookingDetails.partySize} guests`} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Pre-order</Text>
          {preOrderItems.length ? (
            <>
              {preOrderItems.map((orderItem) => {
                const menuItem = menuItems.find((item) => item.id === orderItem.menuItemId);
                const itemName = menuItem?.name ?? 'Menu item';
                return (
                  <View key={orderItem.menuItemId} style={styles.orderLine}>
                    <View style={styles.orderText}>
                      <Text style={styles.itemName}>{itemName} · {orderItem.quantity}</Text>
                      <Text style={styles.mutedText}>Unit price: {formatPriceUzs(orderItem.unitPriceUzs)}</Text>
                    </View>
                    <Text style={styles.price}>
                      {formatPriceUzs(orderItem.quantity * orderItem.unitPriceUzs)}
                    </Text>
                  </View>
                );
              })}
              <ReviewRow label="Subtotal" value={formatPriceUzs(subtotalUzs)} />
            </>
          ) : (
            <Text style={styles.body}>No pre-order included.</Text>
          )}
        </View>

        {saveError ? (
          <Text accessibilityRole="alert" style={styles.errorMessage}>{saveError}</Text>
        ) : null}

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: isSaving }}
          disabled={isSaving}
          onPress={confirmBooking}
          style={({ pressed }) => [styles.primaryButton, isSaving && styles.disabledButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>{isSaving ? 'Saving…' : saveError ? 'Retry' : 'Confirm booking'}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  const styles = useThemedStyles(baseStyles);
  return (
    <View style={styles.reviewRow}>
      <Text style={styles.mutedText}>{label}</Text>
      <Text style={styles.valueText}>{value}</Text>
    </View>
  );
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FBF8F2' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 16 },
  title: { color: '#28231D', fontSize: 28, fontWeight: '700' },
  body: { color: '#5B5247', fontSize: 16, lineHeight: 23 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, gap: 12 },
  sectionTitle: { color: '#28231D', fontSize: 19, fontWeight: '700' },
  reviewRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  mutedText: { color: '#5B5247', fontSize: 15, lineHeight: 22 },
  valueText: { flexShrink: 1, color: '#28231D', fontSize: 15, fontWeight: '600', textAlign: 'right' },
  orderLine: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 4 },
  orderText: { flex: 1, gap: 3 },
  itemName: { color: '#28231D', fontSize: 16, fontWeight: '600' },
  price: { color: '#67351F', fontSize: 15, fontWeight: '600', textAlign: 'right' },
  errorMessage: { color: '#8A241D', backgroundColor: '#FCE8E6', borderRadius: 12, padding: 14, fontSize: 15, lineHeight: 22 },
  primaryButton: { minHeight: 56, borderRadius: 14, backgroundColor: '#7A3E25', alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', textAlign: 'center' },
  disabledButton: { backgroundColor: '#BFB4A5' },
  pressed: { opacity: 0.75 },
});
