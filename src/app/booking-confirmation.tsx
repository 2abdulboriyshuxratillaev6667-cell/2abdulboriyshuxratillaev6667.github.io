import { router, Stack } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useBookingDraft } from '@/context/booking-draft-context';
import { menuItems } from '@/data/menu-items';
import { useThemedStyles } from '@/context/themed-styles';

function formatPriceUzs(priceUzs: number) {
  return `${priceUzs.toLocaleString('en-US')} UZS`;
}

export default function BookingConfirmationScreen() {
  const styles = useThemedStyles(baseStyles);
  const { confirmedBooking } = useBookingDraft();

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: 'Booking confirmed', headerBackVisible: false }} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{confirmedBooking ? 'Your booking is confirmed' : 'Booking confirmation unavailable'}</Text>
        {confirmedBooking ? (
          <>
            <Text style={styles.body}>Your reservation was saved on this device.</Text>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Reservation</Text>
              <ConfirmationRow label="Date" value={confirmedBooking.date} />
              <ConfirmationRow label="Time" value={confirmedBooking.time} />
              <ConfirmationRow label="Party size" value={`${confirmedBooking.partySize} guests`} />
            </View>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Pre-order</Text>
              {confirmedBooking.preOrderItems.length ? (
                confirmedBooking.preOrderItems.map((orderItem) => {
                  const menuItem = menuItems.find((item) => item.id === orderItem.menuItemId);
                  return (
                    <View key={orderItem.menuItemId} style={styles.orderLine}>
                      <Text style={styles.itemName}>
                        {menuItem?.name ?? 'Menu item'} · {orderItem.quantity}
                      </Text>
                      <Text style={styles.price}>
                        {formatPriceUzs(orderItem.quantity * orderItem.unitPriceUzs)}
                      </Text>
                    </View>
                  );
                })
              ) : (
                <Text style={styles.body}>No pre-order included.</Text>
              )}
            </View>
          </>
        ) : (
          <Text style={styles.body}>Return to Home to start a new booking.</Text>
        )}

        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/')}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>Done · Return to Home</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function ConfirmationRow({ label, value }: { label: string; value: string }) {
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
  valueText: { color: '#28231D', fontSize: 15, fontWeight: '600' },
  orderLine: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  itemName: { flex: 1, color: '#28231D', fontSize: 16, fontWeight: '600' },
  price: { color: '#67351F', fontSize: 15, fontWeight: '600', textAlign: 'right' },
  primaryButton: { minHeight: 56, borderRadius: 14, backgroundColor: '#7A3E25', alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', textAlign: 'center' },
  pressed: { opacity: 0.75 },
});
