import React, { useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurTargetView } from 'expo-blur';
import { supabase } from '../lib/supabase';
import { LiquidGlassButton } from '../components/LiquidGlass';
import GradientText from '../components/GradientText';
import Glass from '../components/Glass';
import { colors, fonts, photos, type } from '../theme';

function todayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function parseWholeNumber(text) {
  return /^-?\d+$/.test(text.trim()) ? Number(text.trim()) : null;
}

function Field({ label, last, ...inputProps }) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.field, last && styles.fieldLast]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, focused && styles.inputFocused]}
        placeholderTextColor={colors.tertiaryText}
        selectionColor={colors.accent}
        keyboardAppearance="dark"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...inputProps}
      />
    </View>
  );
}

export default function AddSaleScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const blurTarget = useRef(null);
  const [date, setDate] = useState(todayString());
  const [degF, setDegF] = useState('');
  const [iceCream, setIceCream] = useState('');
  const [coffee, setCoffee] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date.trim()) || isNaN(new Date(date.trim()))) {
      Alert.alert('Invalid date', 'Enter the date as YYYY-MM-DD.');
      return;
    }

    const values = {
      degF: parseWholeNumber(degF),
      sales_icecream: parseWholeNumber(iceCream),
      sales_coffee: parseWholeNumber(coffee),
    };
    if (Object.values(values).some((v) => v === null)) {
      Alert.alert('Missing values', 'Enter whole numbers for temperature and both sales amounts.');
      return;
    }

    setSaving(true);
    const { error } = await supabase.from('sales').insert({
      // Noon local time keeps the date the same when shown in nearby time zones.
      sales_date: new Date(`${date.trim()}T12:00:00`).toISOString(),
      ...values,
    });
    setSaving(false);

    if (error) {
      Alert.alert('Could not save sale', error.message);
      return;
    }
    navigation.goBack();
  }

  return (
    <View style={styles.flex}>
      <BlurTargetView ref={blurTarget} style={StyleSheet.absoluteFill}>
        <Image source={{ uri: photos.beansCup.uri }} style={StyleSheet.absoluteFill} contentFit="cover" />
        <LinearGradient
          colors={['rgba(0,0,0,0.35)', 'rgba(0,0,0,0.75)', '#000']}
          style={StyleSheet.absoluteFill}
        />
      </BlurTargetView>

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.content,
            // The header is transparent, so leave room for it above the content.
            { paddingTop: insets.top + 64, paddingBottom: tabBarHeight + 32 },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={type.eyebrow}>New entry</Text>
          <Text style={[type.headline, styles.title]}>Record</Text>
          <GradientText style={type.accentHeadline}>a sale.</GradientText>
          <Text style={[type.subhead, styles.subhead]}>
            Today's numbers, saved in a moment.
          </Text>

          <Glass blurTarget={blurTarget} style={styles.form}>
            <Field label="Date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
            <Field
              label="Temperature (°F)"
              value={degF}
              onChangeText={setDegF}
              keyboardType="numbers-and-punctuation"
              placeholder="72"
            />
            <Field
              label="Ice cream sales"
              value={iceCream}
              onChangeText={setIceCream}
              keyboardType="number-pad"
              placeholder="120"
            />
            <Field
              label="Hot coffee sales"
              value={coffee}
              onChangeText={setCoffee}
              keyboardType="number-pad"
              placeholder="45"
              last
            />
          </Glass>

          <LiquidGlassButton
            title={saving ? 'Saving…' : 'Save sale'}
            prominent
            blurTarget={blurTarget}
            onPress={handleSave}
            disabled={saving}
            style={styles.save}
          />
          <Text style={styles.credit}>Photo by {photos.beansCup.credit} on Unsplash</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboard: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
  },
  title: {
    marginTop: 12,
  },
  subhead: {
    marginTop: 10,
  },
  form: {
    marginTop: 32,
    padding: 20,
  },
  field: {
    marginBottom: 18,
  },
  fieldLast: {
    marginBottom: 0,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.secondaryText,
    marginBottom: 8,
  },
  input: {
    fontFamily: fonts.regular,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 17,
    color: colors.text,
  },
  inputFocused: {
    borderColor: colors.accent,
    borderWidth: 2,
    // Keep the text from shifting when the border gets thicker.
    paddingVertical: 13,
    paddingHorizontal: 15,
  },
  save: {
    marginTop: 24,
  },
  credit: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.tertiaryText,
    textAlign: 'center',
    marginTop: 24,
  },
});
