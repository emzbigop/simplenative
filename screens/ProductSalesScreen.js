import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useSales, formatDate, bestDay } from '../lib/useSales';
import { products } from '../products';
import PhotoHero from '../components/PhotoHero';
import Glass from '../components/Glass';
import GradientBar from '../components/GradientBar';
import { LiquidGlassButton } from '../components/LiquidGlass';
import { colors, fonts, type } from '../theme';

// Day-by-day sales for one product (ice cream or hot coffee).
export default function ProductSalesScreen({ route, navigation }) {
  const product = products[route.params.product];
  const { height } = useWindowDimensions();
  const tabBarHeight = useBottomTabBarHeight();
  const { sales, loading, refreshing, error, refresh } = useSales();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.secondaryText} />
      </View>
    );
  }

  const values = sales.map((s) => s[product.field] ?? 0);
  const total = values.reduce((sum, v) => sum + v, 0);
  const average = sales.length ? Math.round(total / sales.length) : 0;
  const best = bestDay(sales, product.field);
  const max = Math.max(...values, 1);
  const days = `${sales.length} ${sales.length === 1 ? 'day' : 'days'}`;

  const header = (
    <View>
      <PhotoHero
        photo={product.salesPhoto}
        eyebrow={`${product.name} sales`}
        title={String(total)}
        titleStyle={styles.bigNumber}
        accent="sold so far."
        subhead={sales.length ? `Across ${days}, about ${average} a day.` : 'No sales recorded yet.'}
        style={{ minHeight: height * 0.78 }}
      >
        {(blurTarget) => (
          <>
            <Glass blurTarget={blurTarget} style={styles.stats}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{best ? best[product.field] : '—'}</Text>
                <Text style={styles.statLabel}>Best day</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>{average}</Text>
                <Text style={styles.statLabel}>Daily average</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>{sales.length}</Text>
                <Text style={styles.statLabel}>Days</Text>
              </View>
            </Glass>
            <LiquidGlassButton
              title="How weather affects it"
              blurTarget={blurTarget}
              onPress={() => navigation.navigate(product.insightsRoute)}
              style={styles.insightsButton}
            />
          </>
        )}
      </PhotoHero>

      {error && <Text style={styles.error}>Could not load sales. {error}</Text>}

      <View style={styles.section}>
        <Text style={type.sectionEyebrow}>History</Text>
        <Text style={type.sectionTitle}>Day by day.</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={{ paddingBottom: tabBarHeight + 32 }}
      data={sales}
      keyExtractor={(item) => String(item.id)}
      refreshing={refreshing}
      onRefresh={refresh}
      ListHeaderComponent={header}
      ListEmptyComponent={!error && <Text style={styles.empty}>No sales recorded yet.</Text>}
      renderItem={({ item, index }) => {
        const value = item[product.field] ?? 0;
        return (
          <View
            style={[
              styles.row,
              index === 0 && styles.rowFirst,
              index === sales.length - 1 && styles.rowLast,
            ]}
          >
            <View style={styles.rowTop}>
              <View>
                <Text style={styles.date}>{formatDate(item.sales_date)}</Text>
                <Text style={styles.temp}>{item.degF}°F</Text>
              </View>
              <Text style={styles.value}>{value}</Text>
            </View>
            <GradientBar fraction={value / max} style={styles.bar} />
          </View>
        );
      }}
    />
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
  bigNumber: {
    fontSize: 96,
    lineHeight: 100,
    letterSpacing: -4,
  },
  stats: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    marginTop: 32,
    paddingVertical: 20,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: fonts.semibold,
    fontSize: 28,
    color: colors.text,
    letterSpacing: -0.6,
  },
  statLabel: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.secondaryText,
    marginTop: 2,
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    backgroundColor: colors.glassBorder,
  },
  insightsButton: {
    marginTop: 24,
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
  empty: {
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.secondaryText,
    fontSize: 17,
  },
  row: {
    marginHorizontal: 20,
    backgroundColor: colors.surface,
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.separator,
  },
  rowFirst: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  rowLast: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    borderBottomWidth: 0,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: 17,
    color: colors.text,
  },
  temp: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.secondaryText,
    marginTop: 3,
  },
  value: {
    fontFamily: fonts.semibold,
    fontSize: 28,
    color: colors.text,
    letterSpacing: -0.6,
  },
  bar: {
    marginTop: 14,
  },
});
