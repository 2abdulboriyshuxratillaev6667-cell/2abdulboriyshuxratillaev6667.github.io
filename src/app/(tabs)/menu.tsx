import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useThemedStyles } from '@/context/themed-styles';
import { LOCAL_PHOTO_PLACEHOLDER, menuItems } from '@/data/menu-items';
import type { MenuItem } from '@/models/menu-item';

const categories = Array.from(new Set(menuItems.map((item) => item.category)));

function formatPriceUzs(priceUzs: number) {
  return `${priceUzs.toLocaleString('en-US')} UZS`;
}

function MenuCard({ item }: { item: MenuItem }) {
  const styles = useThemedStyles(baseStyles);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${formatPriceUzs(item.priceUzs)}`}
      onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}
      style={({ pressed }) => [styles.itemCard, pressed && styles.pressed]}>
      {item.photo === LOCAL_PHOTO_PLACEHOLDER ? (
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel={`Photo coming soon for ${item.name}`}
          style={styles.photoPlaceholder}>
          <Text style={styles.photoIcon}>✦</Text>
          <Text style={styles.photoText}>Photo coming soon</Text>
        </View>
      ) : null}
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>{formatPriceUzs(item.priceUzs)}</Text>
      </View>
    </Pressable>
  );
}

export default function MenuScreen() {
  const styles = useThemedStyles(baseStyles);
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Menu</Text>
        <Text style={styles.sampleNotice}>
          Sample menu and prices for preview. Restaurant details are not confirmed.
        </Text>

        {categories.map((category) => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category}</Text>
            {menuItems
              .filter((item) => item.category === category)
              .map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FBF8F2' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 16 },
  title: { color: '#28231D', fontSize: 30, fontWeight: '700' },
  sampleNotice: {
    color: '#5B5247',
    backgroundColor: '#F0E8DB',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    lineHeight: 20,
  },
  categorySection: { gap: 12 },
  categoryTitle: { color: '#67351F', fontSize: 22, fontWeight: '700' },
  itemCard: {
    minHeight: 112,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
  },
  photoPlaceholder: {
    width: 104,
    height: 88,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
    backgroundColor: '#E9E1D4',
  },
  photoIcon: { color: '#87643A', fontSize: 22 },
  photoText: { color: '#5B5247', fontSize: 11, fontWeight: '600', textAlign: 'center' },
  itemInfo: { flex: 1, gap: 8 },
  itemName: { color: '#28231D', fontSize: 18, fontWeight: '700' },
  itemPrice: { color: '#67351F', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.75 },
});
