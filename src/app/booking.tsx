import { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { illustrativeOpeningHours, mockTables } from '@/data/booking-options';
import { useBookingDraft } from '@/context/booking-draft-context';
import { getPlaceholderTextColor, useTheme } from '@/context/theme-context';
import { useThemedStyles } from '@/context/themed-styles';

type FieldName = 'guestName' | 'contact' | 'date' | 'time' | 'partySize';

type FormValues = Record<FieldName, string>;

type FormErrors = Partial<Record<FieldName, string>>;

type DateValidationResult = {
  isoDate: string | null;
  error: string | null;
};

function formatLocalDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getDateAfterDays(days: number) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return formatLocalDate(date);
}

function validateIsoDate(value: string): DateValidationResult {
  const dateMatch = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!dateMatch) {
    return { isoDate: null, error: 'Enter the date in YYYY-MM-DD format.' };
  }

  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const day = Number(dateMatch[3]);
  const parsedDate = new Date(0);
  parsedDate.setHours(0, 0, 0, 0);
  parsedDate.setFullYear(year, month - 1, day);

  if (
    parsedDate.getFullYear() !== year ||
    parsedDate.getMonth() !== month - 1 ||
    parsedDate.getDate() !== day
  ) {
    return { isoDate: null, error: 'Enter a real calendar date.' };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (parsedDate < today) {
    return { isoDate: null, error: 'Choose today or a future date.' };
  }

  return { isoDate: formatLocalDate(parsedDate), error: null };
}

function isValidBookingTime(value: string) {
  const timeMatch = value.match(/^(\d{2}):(\d{2})$/);
  if (!timeMatch) return false;

  const hours = Number(timeMatch[1]);
  const minutes = Number(timeMatch[2]);
  if (hours > 23 || minutes > 59) return false;

  const timeInMinutes = hours * 60 + minutes;
  const openingTimeInMinutes = 11 * 60;
  const lastTimeInMinutes = 22 * 60 + 30;
  return (
    timeInMinutes >= openingTimeInMinutes &&
    timeInMinutes <= lastTimeInMinutes &&
    timeInMinutes % illustrativeOpeningHours.intervalMinutes === 0
  );
}

function BookingField({
  label,
  value,
  placeholder,
  error,
  keyboardType = 'default',
  quickSelects,
  onChangeText,
}: {
  label: string;
  value: string;
  placeholder: string;
  error?: string;
  keyboardType?: 'default' | 'phone-pad' | 'number-pad';
  quickSelects?: { label: string; value: string; selected: boolean; onSelect: () => void }[];
  onChangeText: (value: string) => void;
}) {
  const styles = useThemedStyles(baseStyles);
  const { themeId } = useTheme();
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {quickSelects ? (
        <View style={styles.quickSelectRow}>
          {quickSelects.map((option) => (
            <Pressable
              key={option.label}
              accessibilityRole="button"
              accessibilityLabel={`${option.label}, ${option.value}`}
              accessibilityState={{ selected: option.selected }}
              onPress={option.onSelect}
              style={({ pressed }) => [
                styles.quickSelectChip,
                option.selected && styles.quickSelectChipSelected,
                pressed && styles.pressed,
              ]}>
              <Text
                style={[
                  styles.quickSelectText,
                  option.selected && styles.quickSelectTextSelected,
                ]}>
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={getPlaceholderTextColor(themeId)}
        keyboardType={keyboardType}
        autoCapitalize={label === 'Guest name' ? 'words' : 'none'}
        style={[styles.input, error && styles.inputError]}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

export default function BookingEntryScreen() {
  const styles = useThemedStyles(baseStyles);
  const { setBookingDetails, setPreOrderItems } = useBookingDraft();
  const [values, setValues] = useState<FormValues>({
    guestName: '',
    contact: '',
    date: '',
    time: '',
    partySize: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const dateQuickSelects = [
    { label: 'Today', value: getDateAfterDays(0) },
    { label: 'Tomorrow', value: getDateAfterDays(1) },
    { label: '+7 days', value: getDateAfterDays(7) },
  ];
  const timeQuickSelects = ['12:00', '18:00', '19:00', '20:00'];

  function updateField(field: FieldName, value: string) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }));
  }

  function handleSubmit() {
    const nextErrors: FormErrors = {};
    let normalizedDate = '';

    if (!values.guestName.trim()) {
      nextErrors.guestName = 'Enter your name.';
    }

    const contactDigitCount = values.contact.match(/\d/g)?.length ?? 0;
    if (!values.contact.trim()) {
      nextErrors.contact = 'Enter a phone or contact number.';
    } else if (contactDigitCount < 7) {
      nextErrors.contact = 'Enter at least 7 digits.';
    }

    if (!values.date.trim()) {
      nextErrors.date = 'Enter a booking date.';
    } else {
      const dateResult = validateIsoDate(values.date);
      if (dateResult.error) {
        nextErrors.date = dateResult.error;
      } else if (dateResult.isoDate) {
        normalizedDate = dateResult.isoDate;
      }
    }

    if (!values.time.trim()) {
      nextErrors.time = 'Enter a booking time.';
    } else if (!isValidBookingTime(values.time)) {
      nextErrors.time = 'Choose a time from 11:00 to 22:30 in 30-minute steps.';
    }

    const partySize = Number(values.partySize);
    const fitsMockTable = mockTables.some((table) => table.capacity >= partySize);
    if (!values.partySize.trim()) {
      nextErrors.partySize = 'Enter your party size.';
    } else if (!Number.isInteger(partySize) || partySize < 1 || !fitsMockTable) {
      nextErrors.partySize = 'Enter a whole number from 1 to 6.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setBookingDetails({
        guestName: values.guestName.trim(),
        contact: values.contact.trim(),
        date: normalizedDate,
        time: values.time,
        partySize,
      });
      setPreOrderItems([]);
      router.push('/pre-order');
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Book a table</Text>
        <Text style={styles.intro}>Enter your details to check that they are complete.</Text>

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Illustrative schedule and table sizes</Text>
          <Text style={styles.noticeText}>
            Daily hours: {illustrativeOpeningHours.opensAt}-{illustrativeOpeningHours.closesAt}.
            {' '}Booking times are every 30 minutes through {illustrativeOpeningHours.lastBookingTime}.
            {' '}Example table sizes: {mockTables.map((table) => table.capacity).join(', ')} guests.
          </Text>
          <Text style={styles.noticeText}>These examples are not confirmed hours or live availability.</Text>
        </View>

        <BookingField
          label="Guest name"
          value={values.guestName}
          onChangeText={(value) => updateField('guestName', value)}
          placeholder="Your name"
          error={errors.guestName}
        />
        <BookingField
          label="Phone"
          value={values.contact}
          onChangeText={(value) => updateField('contact', value)}
          placeholder="At least 7 digits"
          keyboardType="phone-pad"
          error={errors.contact}
        />
        <BookingField
          label="Date"
          value={values.date}
          onChangeText={(value) => updateField('date', value)}
          placeholder="YYYY-MM-DD"
          quickSelects={dateQuickSelects.map((option) => ({
            ...option,
            selected: values.date === option.value,
            onSelect: () => updateField('date', option.value),
          }))}
          error={errors.date}
        />
        <BookingField
          label="Time (24-hour)"
          value={values.time}
          onChangeText={(value) => updateField('time', value)}
          placeholder="HH:mm"
          quickSelects={timeQuickSelects.map((value) => ({
            label: value,
            value,
            selected: values.time === value,
            onSelect: () => updateField('time', value),
          }))}
          error={errors.time}
        />
        <BookingField
          label="Party size"
          value={values.partySize}
          onChangeText={(value) => updateField('partySize', value)}
          placeholder="1 to 6 guests"
          keyboardType="number-pad"
          error={errors.partySize}
        />

        <Pressable
          accessibilityRole="button"
          onPress={handleSubmit}
          style={({ pressed }) => [styles.submitButton, pressed && styles.pressed]}>
          <Text style={styles.submitButtonText}>Check details</Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FBF8F2' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 16 },
  title: { color: '#28231D', fontSize: 30, fontWeight: '700' },
  intro: { color: '#5B5247', fontSize: 16, lineHeight: 23 },
  notice: { backgroundColor: '#F0E8DB', borderRadius: 12, padding: 14, gap: 6 },
  noticeTitle: { color: '#28231D', fontSize: 16, fontWeight: '700' },
  noticeText: { color: '#5B5247', fontSize: 14, lineHeight: 20 },
  field: { gap: 6 },
  label: { color: '#28231D', fontSize: 16, fontWeight: '600' },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: '#BFB4A5',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    color: '#28231D',
    fontSize: 16,
  },
  inputError: { borderColor: '#A3352B' },
  errorText: { color: '#A3352B', fontSize: 14, lineHeight: 20 },
  quickSelectRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  quickSelectChip: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#A88E71',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickSelectChipSelected: { backgroundColor: '#7A3E25', borderColor: '#7A3E25' },
  quickSelectText: { color: '#67351F', fontSize: 15, fontWeight: '600' },
  quickSelectTextSelected: { color: '#FFFFFF' },
  submitButton: {
    minHeight: 56,
    borderRadius: 14,
    backgroundColor: '#7A3E25',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  submitButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
