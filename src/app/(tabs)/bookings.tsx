import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { Booking, PreOrderItem } from '@/context/booking-draft-context';
import { getOnPrimaryColor, useTheme } from '@/context/theme-context';
import { useThemedStyles } from '@/context/themed-styles';
import { menuItems } from '@/data/menu-items';

const BOOKINGS_STORAGE_KEY = '@silk-road-kitchen/bookings';

type RetryAction = 'load' | 'cancel' | null;

function isPreOrderItem(value: unknown): value is PreOrderItem {
  if (typeof value !== 'object' || value === null) return false;
  if (!('menuItemId' in value) || !('quantity' in value) || !('unitPriceUzs' in value)) {
    return false;
  }

  return (
    typeof value.menuItemId === 'string' &&
    typeof value.quantity === 'number' &&
    typeof value.unitPriceUzs === 'number'
  );
}

function isBooking(value: unknown): value is Booking {
  if (typeof value !== 'object' || value === null) return false;

  const booking = value as Record<string, unknown>;
  return (
    typeof booking.id === 'string' &&
    typeof booking.guestName === 'string' &&
    typeof booking.phone === 'string' &&
    typeof booking.date === 'string' &&
    typeof booking.time === 'string' &&
    typeof booking.partySize === 'number' &&
    Array.isArray(booking.preOrderItems) &&
    booking.preOrderItems.every(isPreOrderItem) &&
    typeof booking.createdAt === 'string'
  );
}

function parseBookings(bookingsJson: string | null): Booking[] {
  if (bookingsJson === null) return [];

  const storedValue: unknown = JSON.parse(bookingsJson);
  if (!Array.isArray(storedValue) || !storedValue.every(isBooking)) {
    throw new Error('Saved bookings are not in the expected format.');
  }
  return storedValue;
}

function getBookingDateTime(booking: Booking) {
  return new Date(`${booking.date}T${booking.time}:00`).getTime();
}

function sortBookings(bookings: Booking[]) {
  const now = Date.now();
  return [...bookings].sort((first, second) => {
    const firstTime = getBookingDateTime(first);
    const secondTime = getBookingDateTime(second);
    const firstIsPast = firstTime < now;
    const secondIsPast = secondTime < now;

    if (firstIsPast !== secondIsPast) return firstIsPast ? 1 : -1;
    return firstTime - secondTime;
  });
}

function formatPriceUzs(priceUzs: number) {
  return `${priceUzs.toLocaleString('en-US')} UZS`;
}

export default function BookingsScreen() {
  const styles = useThemedStyles(baseStyles);
  const { theme, themeId } = useTheme();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cancellingBookingId, setCancellingBookingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [retryAction, setRetryAction] = useState<RetryAction>(null);
  const [bookingToCancel, setBookingToCancel] = useState<Booking | null>(null);
  const pendingCancellationId = useRef<string | null>(null);

  const loadBookings = useCallback(async (isActive: () => boolean = () => true) => {
    setIsLoading(true);

    try {
      const bookingsJson = await AsyncStorage.getItem(BOOKINGS_STORAGE_KEY);
      const storedBookings = parseBookings(bookingsJson);
      if (isActive()) {
        setBookings(sortBookings(storedBookings));
        if (!pendingCancellationId.current) {
          setErrorMessage('');
          setRetryAction(null);
        }
      }
    } catch {
      if (isActive()) {
        setErrorMessage('We could not load your bookings. Please try again.');
        setRetryAction('load');
      }
    } finally {
      if (isActive()) setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      void loadBookings(() => isActive);
      return () => {
        isActive = false;
      };
    }, [loadBookings]),
  );

  async function cancelBooking(bookingId: string) {
    if (cancellingBookingId) return;

    setCancellingBookingId(bookingId);
    setErrorMessage('');
    setRetryAction(null);

    try {
      const bookingsJson = await AsyncStorage.getItem(BOOKINGS_STORAGE_KEY);
      const storedBookings = parseBookings(bookingsJson);
      const remainingBookings = storedBookings.filter((booking) => booking.id !== bookingId);

      await AsyncStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(remainingBookings));
      setBookings(sortBookings(remainingBookings));
      pendingCancellationId.current = null;
      setErrorMessage('');
      setRetryAction(null);
    } catch {
      pendingCancellationId.current = bookingId;
      setErrorMessage('We could not cancel this booking. It is still saved. Please try again.');
      setRetryAction('cancel');
    } finally {
      setCancellingBookingId(null);
    }
  }

  function askToCancel(booking: Booking) {
    setBookingToCancel(booking);
  }

  function confirmCancellation() {
    if (!bookingToCancel) return;
    const bookingId = bookingToCancel.id;
    setBookingToCancel(null);
    void cancelBooking(bookingId);
  }

  function retry() {
    if (retryAction === 'cancel' && pendingCancellationId.current) {
      void cancelBooking(pendingCancellationId.current);
      return;
    }
    void loadBookings();
  }

  const isBusy = isLoading || cancellingBookingId !== null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.intro}>Bookings saved on this device.</Text>

        {errorMessage ? (
          <View accessibilityRole="alert" style={styles.errorCard}>
            <Text style={styles.errorText}>{errorMessage}</Text>
            <Pressable
              accessibilityRole="button"
              disabled={cancellingBookingId !== null}
              onPress={retry}
              style={({ pressed }) => [
                styles.retryButton,
                cancellingBookingId !== null && styles.disabledButton,
                pressed && styles.pressed,
              ]}>
              <Text style={styles.retryButtonText}>Retry</Text>
            </Pressable>
          </View>
        ) : null}

        {isLoading ? (
          <Text accessibilityRole="text" style={styles.message}>Loading your bookings…</Text>
        ) : bookings.length === 0 && !errorMessage ? (
          <View style={styles.emptyCard}>
            <Text style={styles.sectionTitle}>No bookings yet</Text>
            <Text style={styles.message}>Your bookings will appear here after they are saved.</Text>
          </View>
        ) : null}

        {bookings.map((booking) => (
          <BookingCard
            key={booking.id}
            booking={booking}
            isBusy={isBusy}
            onCancel={() => askToCancel(booking)}
          />
        ))}
      </ScrollView>

      <Modal
        visible={bookingToCancel !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setBookingToCancel(null)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text accessibilityRole="header" style={[styles.modalTitle, { color: theme.text }]}>
              Cancel booking?
            </Text>
            <Text style={[styles.modalMessage, { color: theme.text }]}>
              {bookingToCancel
                ? `Cancel the booking for ${bookingToCancel.guestName} on ${bookingToCancel.date} at ${bookingToCancel.time}?`
                : ''}
            </Text>
            <View style={styles.modalActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setBookingToCancel(null)}
                style={({ pressed }) => [
                  styles.modalCancelButton,
                  { borderColor: theme.border },
                  pressed && styles.pressed,
                ]}>
                <Text style={[styles.modalCancelText, { color: theme.text }]}>Cancel</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={confirmCancellation}
                style={({ pressed }) => [
                  styles.modalConfirmButton,
                  { backgroundColor: theme.primary },
                  pressed && styles.pressed,
                ]}>
                <Text style={[styles.modalConfirmText, { color: getOnPrimaryColor(themeId) }]}>Cancel booking</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function BookingCard({
  booking,
  isBusy,
  onCancel,
}: {
  booking: Booking;
  isBusy: boolean;
  onCancel: () => void;
}) {
  const styles = useThemedStyles(baseStyles);
  const subtotalUzs = booking.preOrderItems.reduce(
    (total, item) => total + item.quantity * item.unitPriceUzs,
    0,
  );

  return (
    <View style={styles.bookingCard}>
      <Text style={styles.sectionTitle}>{booking.guestName}</Text>
      <BookingDetail label="Phone" value={booking.phone} />
      <BookingDetail label="Date" value={booking.date} />
      <BookingDetail label="Time" value={booking.time} />
      <BookingDetail label="Party size" value={`${booking.partySize} guests`} />

      <View style={styles.preOrderSection}>
        <Text style={styles.preOrderTitle}>Pre-order</Text>
        {booking.preOrderItems.length > 0 ? (
          <>
            {booking.preOrderItems.map((orderItem, index) => {
              const menuItem = menuItems.find((item) => item.id === orderItem.menuItemId);
              return (
                <View key={`${orderItem.menuItemId}-${index}`} style={styles.itemRow}>
                  <View style={styles.itemDescription}>
                    <Text style={styles.itemName}>
                      {menuItem?.name ?? 'Menu item'} · {orderItem.quantity}
                    </Text>
                    <Text style={styles.secondaryText}>
                      {formatPriceUzs(orderItem.unitPriceUzs)} each
                    </Text>
                  </View>
                  <Text style={styles.itemTotal}>
                    {formatPriceUzs(orderItem.quantity * orderItem.unitPriceUzs)}
                  </Text>
                </View>
              );
            })}
            <BookingDetail label="Subtotal" value={formatPriceUzs(subtotalUzs)} />
          </>
        ) : (
          <Text style={styles.secondaryText}>No pre-order included.</Text>
        )}
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Cancel booking for ${booking.guestName}`}
        accessibilityState={{ disabled: isBusy }}
        disabled={isBusy}
        onPress={onCancel}
        style={({ pressed }) => [
          styles.cancelButton,
          isBusy && styles.disabledButton,
          pressed && styles.pressed,
        ]}>
        <Text style={styles.cancelButtonText}>Cancel booking</Text>
      </Pressable>
    </View>
  );
}

function BookingDetail({ label, value }: { label: string; value: string }) {
  const styles = useThemedStyles(baseStyles);
  return (
    <View style={styles.detailRow}>
      <Text style={styles.secondaryText}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FBF8F2' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 16 },
  title: { color: '#28231D', fontSize: 30, fontWeight: '700' },
  intro: { color: '#5B5247', fontSize: 16, lineHeight: 23 },
  message: { color: '#5B5247', fontSize: 16, lineHeight: 23 },
  emptyCard: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 18, gap: 8 },
  bookingCard: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 18, gap: 12 },
  sectionTitle: { color: '#28231D', fontSize: 20, fontWeight: '700' },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  secondaryText: { color: '#5B5247', fontSize: 15, lineHeight: 22 },
  detailValue: { flexShrink: 1, color: '#28231D', fontSize: 15, fontWeight: '600', textAlign: 'right' },
  preOrderSection: { borderTopWidth: 1, borderTopColor: '#E4DDD2', paddingTop: 12, gap: 10 },
  preOrderTitle: { color: '#28231D', fontSize: 17, fontWeight: '700' },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  itemDescription: { flex: 1, gap: 2 },
  itemName: { color: '#28231D', fontSize: 15, fontWeight: '600' },
  itemTotal: { color: '#67351F', fontSize: 15, fontWeight: '600', textAlign: 'right' },
  cancelButton: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#9B3026',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: { color: '#8A241D', fontSize: 16, fontWeight: '700' },
  errorCard: { backgroundColor: '#FCE8E6', borderRadius: 12, padding: 14, gap: 12 },
  errorText: { color: '#8A241D', fontSize: 15, lineHeight: 22 },
  retryButton: {
    minHeight: 44,
    borderRadius: 10,
    backgroundColor: '#7A3E25',
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  modalBackdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'rgba(0, 0, 0, 0.58)' },
  modalCard: { width: '100%', maxWidth: 440, borderWidth: 1, borderRadius: 18, padding: 20, gap: 14 },
  modalTitle: { fontSize: 21, fontWeight: '700' },
  modalMessage: { fontSize: 16, lineHeight: 23 },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 10, marginTop: 4 },
  modalCancelButton: { minHeight: 48, minWidth: 104, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderRadius: 12, paddingHorizontal: 14 },
  modalCancelText: { fontSize: 16, fontWeight: '600' },
  modalConfirmButton: { minHeight: 48, minWidth: 144, alignItems: 'center', justifyContent: 'center', borderRadius: 12, paddingHorizontal: 14 },
  modalConfirmText: { fontSize: 16, fontWeight: '700', textAlign: 'center' },
  disabledButton: { opacity: 0.55 },
  pressed: { opacity: 0.75 },
});
