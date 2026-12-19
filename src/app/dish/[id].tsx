import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useThemedStyles } from '@/context/themed-styles';
import { LOCAL_PHOTO_PLACEHOLDER, menuItems } from '@/data/menu-items';

function formatPriceUzs(priceUzs: number) {
  return `${priceUzs.toLocaleString('en-US')} UZS`;
}

export default function DishDetailsScreen() {
  const styles = useThemedStyles(baseStyles);
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = menuItems.find((menuItem) => menuItem.id === id);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: item?.name ?? 'Dish details' }} />
      {item ? (
        <ScrollView contentContainerStyle={styles.content}>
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

          <View style={styles.sampleNotice}>
            <Text style={styles.sampleNoticeText}>
              Illustrative sample details and price. Restaurant information is not confirmed.
            </Text>
          </View>

          <View style={styles.details}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.price}>{formatPriceUzs(item.priceUzs)}</Text>
            {item.preparationMinutes !== undefined ? (
              <View style={styles.preparationRow}>
                <Text style={styles.preparationLabel}>Preparation time</Text>
                <Text style={styles.preparationValue}>{item.preparationMinutes} minutes</Text>
              </View>
            ) : null}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.notFound}>
          <Text style={styles.name}>Dish not found</Text>
          <Text style={styles.description}>Return to the menu and choose a dish.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FBF8F2' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 20 },
  photoPlaceholder: {
    width: '100%',
    height: 240,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#E9E1D4',
  },
  photoIcon: { color: '#87643A', fontSize: 40 },
  photoText: { color: '#5B5247', fontSize: 16, fontWeight: '600' },
  sampleNotice: { backgroundColor: '#F0E8DB', borderRadius: 12, padding: 14 },
  sampleNoticeText: { color: '#5B5247', fontSize: 14, lineHeight: 20 },
  details: { gap: 14 },
  name: { color: '#28231D', fontSize: 30, fontWeight: '700' },
  description: { color: '#40392F', fontSize: 17, lineHeight: 25 },
  price: { color: '#67351F', fontSize: 22, fontWeight: '700' },
  preparationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E4DDD2',
    paddingTop: 14,
  },
  preparationLabel: { color: '#5B5247', fontSize: 16 },
  preparationValue: { color: '#28231D', fontSize: 16, fontWeight: '600' },
  notFound: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 10 },
});
