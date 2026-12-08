import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useSales } from '../lib/useSales';
import { products, temperatureBands } from '../products';
import PhotoHero from '../components/PhotoHero';
import GradientBar from '../components/GradientBar';
import { colors, fonts, type } from '../theme';

function averageOf(sales, field) {
  if (!sales.length) return null;
  return Math.round(sales.reduce((sum, s) => sum + (s[field] ?? 0), 0) / sales.length);
}

// One sentence comparing warm days with cool days.
function weatherSummary(sales, product) {
  const lowerName = product.name.toLowerCase();
  if (!sales.length) return 'No sales recorded yet.';

  const warm = averageOf(sales.filter((s) => s.degF >= 70), product.field);
  const cool = averageOf(sales.filter((s) => s.degF < 70), product.field);
  if (warm === null || cool === null) {
    return `Record days across a range of temperatures to see how the weather moves ${lowerName} sales.`;
  }
  if (warm === cool) {
    return `${product.name} sells about the same whatever the weather: around ${warm} a day.`;
  }
  return `On days 70°F and up you average ${warm} ${lowerName} sales a day, versus ${cool} on cooler days.`;
}

// How one product's sales change with the temperature.
export default function ProductInsightsScreen({ route }) {
  const product = products[route.params.product];
  const { height } = useWindowDimensions();
  const tabBarHeight = useBottomTabBarHeight();
  const { sales, loading, error } = useSales();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.secondaryText} />
      </View>
    );
  }

  const bands = temperatureBands.map((band) => {
    const days = sales.filter((s) => s.degF >= band.min && s.degF < band.max);
    return { ...band, days: days.length, average: averageOf(days, product.field) };
  });
  const maxAverage = Math.max(...bands.map((b) => b.average ?? 0), 1);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: tabBarHeight + 32 }}
    >
      <PhotoHero
        photo={product.insightsPhoto}
        eyebrow={`${product.name} · Weather`}
        title="Weather"
        accent="changes everything."
        subhead={weatherSummary(sales, product)}
        style={{ minHeight: height * 0.72 }}
      />

      {error && <Text style={styles.error}>Could not load sales. {error}</Text>}

      <View style={styles.section}>
        <Text style={type.sectionEyebrow}>Average per day</Text>
        <Text style={type.sectionTitle}>By temperature.</Text>

        <View style={styles.card}>
          {bands.map((band, index) => (
            <View key={band.label} style={[styles.band, index === bands.length - 1 && styles.bandLast]}>
              <View style={styles.bandTop}>
                <View>
                  <Text style={styles.bandLabel}>{band.label}</Text>
                  <Text style={styles.bandDays}>
                    {band.days} {band.days === 1 ? 'day' : 'days'}
                  </Text>
                </View>
                <Text style={[styles.bandValue, band.average === null && styles.bandEmpty]}>
                  {band.average ?? '—'}
                </Text>
              </View>
              <GradientBar fraction={(band.average ?? 0) / maxAverage} style={styles.bar} />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  error: {
    fontFamily: fonts.regular,
    color: colors.error,
    textAlign: 'center',
    marginTop: 24,
    marginHorizontal: 24,
    fontSize: 15,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 48,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    paddingHorizontal: 20,
  },
  band: {
    paddingVertical: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.separator,
  },
  bandLast: {
    borderBottomWidth: 0,
  },
  bandTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bandLabel: {
    fontFamily: fonts.medium,
    fontSize: 17,
    color: colors.text,
  },
  bandDays: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.secondaryText,
    marginTop: 3,
  },
  bandValue: {
    fontFamily: fonts.semibold,
    fontSize: 28,
    color: colors.text,
    letterSpacing: -0.6,
  },
  bandEmpty: {
    color: colors.tertiaryText,
  },
  bar: {
    marginTop: 14,
  },
});
