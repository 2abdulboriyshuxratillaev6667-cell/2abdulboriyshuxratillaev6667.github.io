import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>WELCOME</Text>
        <Text style={styles.title}>Silk Road Kitchen</Text>

        <View style={styles.photoPlaceholder} accessibilityLabel="Temporary restaurant photo placeholder">
          <Text style={styles.photoIcon}>⌂</Text>
          <Text style={styles.placeholderTitle}>Restaurant photo</Text>
          <Text style={styles.placeholderNote}>Temporary placeholder</Text>
        </View>

        <View style={styles.hoursCard}>
          <Text style={styles.sectionTitle}>Opening hours</Text>
          <Text style={styles.hoursText}>Hours to be confirmed by the restaurant.</Text>
          <Text style={styles.placeholderNote}>Temporary information</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/booking')}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>Book a table</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate('/menu')}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
          <Text style={styles.secondaryButtonText}>View menu</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FBF8F2' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 16 },
  eyebrow: { color: '#87643A', fontSize: 13, fontWeight: '700', letterSpacing: 2 },
  title: { color: '#28231D', fontSize: 32, fontWeight: '700', marginBottom: 4 },
  photoPlaceholder: {
    height: 190,
    borderRadius: 18,
    backgroundColor: '#E9E1D4',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  photoIcon: { color: '#87643A', fontSize: 34 },
  placeholderTitle: { color: '#3C342A', fontSize: 18, fontWeight: '600' },
  placeholderNote: { color: '#756B5D', fontSize: 14 },
  hoursCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, gap: 7 },
  sectionTitle: { color: '#28231D', fontSize: 19, fontWeight: '700' },
  hoursText: { color: '#40392F', fontSize: 16, lineHeight: 23 },
  primaryButton: {
    minHeight: 58,
    borderRadius: 14,
    backgroundColor: '#7A3E25',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  secondaryButton: {
    minHeight: 58,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#7A3E25',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: { color: '#67351F', fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
