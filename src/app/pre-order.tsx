import { router, Stack } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { menuItems } from '@/data/menu-items';
import { useBookingDraft, type BookingDetails } from '@/context/booking-draft-context';
import { getOnPrimaryColor, useTheme } from '@/context/theme-context';
import type { MenuItem } from '@/models/menu-item';
import { useThemedStyles } from '@/context/themed-styles';

const categories = Array.from(new Set(menuItems.map((item) => item.category)));
const TWO_HOURS_IN_MILLISECONDS = 2 * 60 * 60 * 1000;

function formatPriceUzs(priceUzs: number) {
  return `${priceUzs.toLocaleString('en-US')} UZS`;
}

function isPreOrderAvailable(booking: BookingDetails) {
  const [year, month, day] = booking.date.split('-').map(Number);
  const [hours, minutes] = booking.time.split(':').map(Number);
  const bookingDateTime = new Date(year, month - 1, day, hours, minutes);
  return bookingDateTime.getTime() - Date.now() >= TWO_HOURS_IN_MILLISECONDS;
}

function DishQuantityRow({
  item,
  quantity,
  disabled,
  onChangeQuantity,
}: {
  item: MenuItem;
  quantity: number;
  disabled: boolean;
  onChangeQuantity: (change: number) => void;
}) {
  const styles = useThemedStyles(baseStyles);
  const { theme, themeId } = useTheme();
  return (
    <View style={styles.dishCard}>
      <View style={styles.dishInfo}>
        <Text style={styles.dishName}>{item.name}</Text>
        <Text style={styles.unitPrice}>{formatPriceUzs(item.priceUzs)}</Text>
      </View>
      <View style={styles.quantityControls}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Remove one ${item.name}`}
          accessibilityState={{ disabled: disabled || quantity === 0 }}
          disabled={disabled || quantity === 0}
          onPress={() => onChangeQuantity(-1)}
          style={({ pressed }) => [
            styles.quantityButton,
            (disabled || quantity === 0) && styles.quantityButtonDisabled,
            pressed && styles.pressed,
          ]}>
          <Text
            style={[
              styles.quantityButtonText,
              { color: disabled ? theme.text : getOnPrimaryColor(themeId) },
            ]}>
            -
          </Text>
        </Pressable>
        <Text accessibilityLabel={`${quantity} ${item.name}`} style={styles.quantityText}>
          {quantity}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Add one ${item.name}`}
          accessibilityState={{ disabled }}
          disabled={disabled}
          onPress={() => onChangeQuantity(1)}
          style={({ pressed }) => [
            styles.quantityButton,
            disabled && styles.quantityButtonDisabled,
            pressed && styles.pressed,
          ]}>
          <Text
            style={[
              styles.quantityButtonText,
              { color: disabled ? theme.text : getOnPrimaryColor(themeId) },
            ]}>
            +
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function PreOrderScreen() {
  const styles = useThemedStyles(baseStyles);
  const { theme } = useTheme();
  const { bookingDetails, preOrderItems, setPreOrderItems } = useBookingDraft();
  const [handoffMessage, setHandoffMessage] = useState('');

  if (!bookingDetails) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen options={{ title: 'Pre-order' }} />
        <View style={styles.emptyState}>
          <Text style={styles.screenTitle}>Booking details are missing</Text>
          <Text style={styles.bodyText}>Start with the booking form to continue.</Text>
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

  const canPreOrder = isPreOrderAvailable(bookingDetails);
  const subtotalUzs = preOrderItems.reduce(
    (total, item) => total + item.quantity * item.unitPriceUzs,
    0,
  );

  function changeQuantity(item: MenuItem, change: number) {
    if (!canPreOrder) return;

    setPreOrderItems((currentItems) => {
      const currentItem = currentItems.find((orderItem) => orderItem.menuItemId === item.id);
      const nextQuantity = (currentItem?.quantity ?? 0) + change;
      if (nextQuantity < 0) return currentItems;

      if (nextQuantity === 0) {
        return currentItems.filter((orderItem) => orderItem.menuItemId !== item.id);
      }

      if (currentItem) {
        return currentItems.map((orderItem) =>
          orderItem.menuItemId === item.id
            ? { ...orderItem, quantity: nextQuantity }
            : orderItem,
        );
      }

      return [
        ...currentItems,
        { menuItemId: item.id, quantity: nextQuantity, unitPriceUzs: item.priceUzs },
      ];
    });
    setHandoffMessage('');
  }

  function continueToNextStep(skipPreOrder: boolean) {
    if (skipPreOrder || !canPreOrder) {
      setPreOrderItems([]);
    }
    setHandoffMessage('Your details are ready for review. The reservation has not been saved or confirmed.');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: 'Pre-order' }} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.screenTitle}>Pre-order dishes</Text>
        <Text style={styles.bodyText}>
          For {bookingDetails.guestName}, {bookingDetails.date} at {bookingDetails.time} for{' '}
          {bookingDetails.partySize} guests.
        </Text>

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Sample menu and prices</Text>
          <Text style={styles.noticeText}>
            These local examples are not confirmed restaurant information.
          </Text>
        </View>

        {canPreOrder ? (
          <View style={styles.recommendation}>
            <Text style={styles.recommendationTitle}>Pre-ordering is recommended</Text>
            <Text style={styles.noticeText}>
              Your booking is at least two hours away. Add dishes now, or skip this step.
            </Text>
          </View>
        ) : (
          <View style={styles.notice}>
            <Text style={styles.noticeTitle}>Pre-ordering is unavailable</Text>
            <Text style={styles.noticeText}>
              The kitchen needs at least two hours of notice. You can continue without a pre-order.
            </Text>
          </View>
        )}

        {categories.map((category) => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category}</Text>
            {menuItems
              .filter((item) => item.category === category)
              .map((item) => {
                const quantity =
                  preOrderItems.find((orderItem) => orderItem.menuItemId === item.id)?.quantity ?? 0;
                return (
                  <DishQuantityRow
                    key={item.id}
                    item={item}
                    quantity={quantity}
                    disabled={!canPreOrder}
                    onChangeQuantity={(change) => changeQuantity(item, change)}
                  />
                );
              })}
          </View>
        ))}

        <View style={styles.subtotalCard}>
          <Text style={styles.subtotalTitle}>Pre-order subtotal</Text>
          {preOrderItems.length > 0 ? (
            preOrderItems.map((orderItem) => {
              const menuItem = menuItems.find((item) => item.id === orderItem.menuItemId);
              if (!menuItem) return null;
              return (
                <Text key={orderItem.menuItemId} style={styles.selectedItem}>
                  {menuItem.name} · {orderItem.quantity} × {formatPriceUzs(orderItem.unitPriceUzs)}
                </Text>
              );
            })
          ) : (
            <Text style={styles.noticeText}>No dishes selected.</Text>
          )}
          <Text style={styles.subtotalPrice}>{formatPriceUzs(subtotalUzs)}</Text>
        </View>

        {handoffMessage ? (
          <>
            <Text accessibilityRole="alert" style={styles.handoffMessage}>
              {handoffMessage}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/booking-review')}
              style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
              <Text style={styles.primaryButtonText}>Review booking</Text>
            </Pressable>
          </>
        ) : null}

        {canPreOrder ? (
          <>
            <Pressable
              accessibilityRole="button"
              disabled={preOrderItems.length === 0}
              onPress={() => continueToNextStep(false)}
              style={({ pressed }) => [
                styles.primaryButton,
                preOrderItems.length === 0 && styles.disabledButton,
                pressed && styles.pressed,
              ]}>
              <Text
                style={[
                  styles.primaryButtonText,
                  preOrderItems.length === 0 && { color: theme.text },
                ]}>
                Continue with pre-order
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => continueToNextStep(true)}
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
              <Text style={styles.secondaryButtonText}>Skip pre-order</Text>
            </Pressable>
          </>
        ) : (
          <Pressable
            accessibilityRole="button"
            onPress={() => continueToNextStep(true)}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <Text style={styles.primaryButtonText}>Continue without pre-order</Text>
          </Pressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FBF8F2' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 16 },
  screenTitle: { color: '#28231D', fontSize: 28, fontWeight: '700' },
  bodyText: { color: '#5B5247', fontSize: 16, lineHeight: 23 },
  notice: { backgroundColor: '#F0E8DB', borderRadius: 12, padding: 14, gap: 6 },
  recommendation: { backgroundColor: '#E7F1E8', borderRadius: 12, padding: 14, gap: 6 },
  noticeTitle: { color: '#28231D', fontSize: 16, fontWeight: '700' },
  recommendationTitle: { color: '#2D5C39', fontSize: 16, fontWeight: '700' },
  noticeText: { color: '#5B5247', fontSize: 14, lineHeight: 20 },
  categorySection: { gap: 10 },
  categoryTitle: { color: '#67351F', fontSize: 21, fontWeight: '700' },
  dishCard: {
    minHeight: 76,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },
  dishInfo: { flex: 1, gap: 5 },
  dishName: { color: '#28231D', fontSize: 17, fontWeight: '700' },
  unitPrice: { color: '#67351F', fontSize: 15 },
  quantityControls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  quantityButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#7A3E25',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonDisabled: { backgroundColor: '#BFB4A5' },
  quantityButtonText: { color: '#FFFFFF', fontSize: 22, fontWeight: '700' },
  quantityText: { minWidth: 24, color: '#28231D', fontSize: 18, fontWeight: '700', textAlign: 'center' },
  subtotalCard: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, gap: 8 },
  subtotalTitle: { color: '#28231D', fontSize: 18, fontWeight: '700' },
  selectedItem: { color: '#5B5247', fontSize: 15, lineHeight: 22 },
  subtotalPrice: {
    color: '#67351F',
    fontSize: 20,
    fontWeight: '700',
    borderTopWidth: 1,
    borderTopColor: '#E4DDD2',
    paddingTop: 10,
    marginTop: 4,
  },
  handoffMessage: {
    color: '#2D5C39',
    backgroundColor: '#E7F1E8',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    lineHeight: 23,
  },
  primaryButton: {
    minHeight: 56,
    borderRadius: 14,
    backgroundColor: '#7A3E25',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', textAlign: 'center' },
  disabledButton: { backgroundColor: '#BFB4A5' },
  secondaryButton: {
    minHeight: 54,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#7A3E25',
    backgroundColor: '#FBF8F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: { color: '#67351F', fontSize: 17, fontWeight: '700' },
  emptyState: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 14 },
  pressed: { opacity: 0.75 },
});
