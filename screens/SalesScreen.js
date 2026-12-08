import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSales, formatDate, bestDay } from '../lib/useSales';
import PhotoHero from '../components/PhotoHero';
import Glass from '../components/Glass';
import { LiquidGlassButton, LiquidGlassGroup } from '../components/LiquidGlass';
import { colors, fonts, photos, type } from '../theme';

function BestDayTile({ photo, label, sale, field }) {
  return (
    <View style={styles.tile}>
      <Image source={{ uri: photo.uri }} style={StyleSheet.absoluteFill} contentFit="cover" transition={400} />
      <LinearGradient
        colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.85)']}
        style={StyleSheet.absoluteFill}
      />
      <Text style={styles.tileLabel}>{label}</Text>
      <View>
        <Text style={styles.tileValue}>{sale ? sale[field] : '—'}</Text>
        <Text style={styles.tileCaption}>{sale ? formatDate(sale.sales_date, 'short') : 'No sales yet'}</Text>
      </View>
    </View>
  );
}

export default function SalesScreen({ navigation }) {
  const { height } = useWindowDimensions();
  const tabBarHeight = useBottomTabBarHeight();
  const { sales, loading, refreshing, error, refresh } = useSales();

  const totalIceCream = sales.reduce((sum, s) => sum + (s.sales_icecream ?? 0), 0);
  const totalCoffee = sales.reduce((sum, s) => sum + (s.sales_coffee ?? 0), 0);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.secondaryText} />
      </View>
    );
  }

  const header = (
    <View>
      <PhotoHero
        photo={photos.neonSoftServe}
        eyebrow="Sales"
        title="Every scoop."
        accent="Every cup."
        subhead="Ice cream and hot coffee sales, all in one place."
        style={{ minHeight: height * 0.92 }}
      >
        {(blurTarget) => (
          <>
            <LiquidGlassGroup style={styles.actions}>
              <LiquidGlassButton
                title="Record a sale"
                prominent
                blurTarget={blurTarget}
                onPress={() => navigation.navigate('AddSale')}
              />
              <LiquidGlassButton title="Refresh" blurTarget={blurTarget} onPress={refresh} />
            </LiquidGlassGroup>

            <Glass blurTarget={blurTarget} style={styles.stats}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{totalIceCream}</Text>
                <Text style={styles.statLabel}>Ice cream</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>{totalCoffee}</Text>
                <Text style={styles.statLabel}>Hot coffee</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>{sales.length}</Text>
                <Text style={styles.statLabel}>Days</Text>
              </View>
            </Glass>
          </>
        )}
      </PhotoHero>

      {error && <Text style={styles.error}>Could not load sales. {error}</Text>}

      <View style={styles.section}>
        <Text style={type.sectionEyebrow}>Highlights</Text>
        <Text style={type.sectionTitle}>The best days.</Text>
        <View style={styles.tiles}>
          <BestDayTile
            photo={photos.strawberryCone}
            label="Most ice cream"
            sale={bestDay(sales, 'sales_icecream')}
            field="sales_icecream"
          />
          <BestDayTile
            photo={photos.latteArt}
            label="Most coffee"
            sale={bestDay(sales, 'sales_coffee')}
            field="sales_coffee"
          />
        </View>

        <Text style={[type.sectionEyebrow, styles.listEyebrow]}>History</Text>
        <Text style={type.sectionTitle}>Recent sales.</Text>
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
      renderItem={({ item, index }) => (
        <View
          style={[
            styles.row,
            index === 0 && styles.rowFirst,
            index === sales.length - 1 && styles.rowLast,
          ]}
        >
          <View>
            <Text style={styles.date}>{formatDate(item.sales_date)}</Text>
            <Text style={styles.temp}>{item.degF}°F</Text>
          </View>
          <View style={styles.amounts}>
            <Text style={styles.amount}>
              {item.sales_icecream} <Text style={styles.amountUnit}>ice cream</Text>
            </Text>
            <Text style={styles.amount}>
              {item.sales_coffee} <Text style={styles.amountUnit}>coffee</Text>
            </Text>
          </View>
        </View>
      )}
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
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 28,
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
    fontSize: 32,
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
    paddingTop: 56,
  },
  listEyebrow: {
    marginTop: 56,
  },
  tiles: {
    flexDirection: 'row',
    gap: 12,
  },
  tile: {
    flex: 1,
    height: 230,
    borderRadius: 28,
    overflow: 'hidden',
    padding: 18,
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
  },
  tileLabel: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.text,
  },
  tileValue: {
    fontFamily: fonts.semibold,
    fontSize: 44,
    color: colors.text,
    letterSpacing: -1,
  },
  tileCaption: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.secondaryText,
  },
  empty: {
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.secondaryText,
    fontSize: 17,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  amounts: {
    alignItems: 'flex-end',
  },
  amount: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.text,
  },
  amountUnit: {
    fontFamily: fonts.regular,
    color: colors.secondaryText,
  },
});
