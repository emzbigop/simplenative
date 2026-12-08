import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator, useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { BlurView } from 'expo-blur';
import * as SplashScreen from 'expo-splash-screen';
import SalesScreen from './screens/SalesScreen';
import AddSaleScreen from './screens/AddSaleScreen';
import ProductSalesScreen from './screens/ProductSalesScreen';
import ProductInsightsScreen from './screens/ProductInsightsScreen';
import PhotoHero from './components/PhotoHero';
import { LiquidGlassButton } from './components/LiquidGlass';
import { colors, fontAssets, fonts, photos } from './theme';

// Keep the splash screen up until the custom fonts have loaded.
SplashScreen.preventAutoHideAsync();

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.accent,
    background: colors.background,
    card: colors.background,
    text: colors.text,
    border: colors.separator,
  },
};

const stackScreenOptions = {
  headerTransparent: true,
  headerShadowVisible: false,
  headerTitle: '',
  headerTintColor: colors.text,
  headerBackButtonDisplayMode: 'minimal',
};

// A full-screen photo page that leaves room for the floating tab bar.
function PhotoPage({ linkTitle, onLinkPress, ...heroProps }) {
  const tabBarHeight = useBottomTabBarHeight();
  return (
    <PhotoHero {...heroProps} style={styles.page} contentStyle={{ paddingBottom: tabBarHeight + 8 }}>
      {(blurTarget) =>
        linkTitle && (
          <LiquidGlassButton
            title={linkTitle}
            blurTarget={blurTarget}
            onPress={onLinkPress}
            style={styles.link}
          />
        )
      }
    </PhotoHero>
  );
}

function IceCreamScreen({ navigation }) {
  return (
    <PhotoPage
      photo={photos.strawberryCone}
      eyebrow="Ice Cream"
      title="Cool. Creamy."
      accent="Irresistible."
      subhead="The best-selling treat on a hot day."
      linkTitle="See ice cream sales"
      onLinkPress={() => navigation.navigate('IceCreamSales')}
    />
  );
}

function HotCoffeeScreen({ navigation }) {
  return (
    <PhotoPage
      photo={photos.steamingCup}
      eyebrow="Hot Coffee"
      title="Bold. Rich."
      accent="Always fresh."
      subhead="The go-to order when the temperature drops."
      linkTitle="See coffee sales"
      onLinkPress={() => navigation.navigate('CoffeeSales')}
    />
  );
}

function SalesStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="Sales" component={SalesScreen} options={{ headerShown: false }} />
      <Stack.Screen name="AddSale" component={AddSaleScreen} />
    </Stack.Navigator>
  );
}

function IceCreamStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="IceCream" component={IceCreamScreen} options={{ headerShown: false }} />
      <Stack.Screen name="IceCreamSales" component={ProductSalesScreen} initialParams={{ product: 'icecream' }} />
      <Stack.Screen name="IceCreamInsights" component={ProductInsightsScreen} initialParams={{ product: 'icecream' }} />
    </Stack.Navigator>
  );
}

function HotCoffeeStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="HotCoffee" component={HotCoffeeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="CoffeeSales" component={ProductSalesScreen} initialParams={{ product: 'coffee' }} />
      <Stack.Screen name="CoffeeInsights" component={ProductInsightsScreen} initialParams={{ product: 'coffee' }} />
    </Stack.Navigator>
  );
}

const tabIcons = {
  SalesTab: 'bar-chart',
  IceCreamTab: 'ice-cream',
  HotCoffeeTab: 'cafe',
};

export default function App() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);

  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <View style={styles.root}>
      <NavigationContainer theme={navTheme}>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: colors.text,
            tabBarInactiveTintColor: colors.tertiaryText,
            tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 11 },
            // Float the tab bar over the content so photos show through the glass.
            tabBarStyle: styles.tabBar,
            tabBarBackground: () => (
              <BlurView tint="dark" intensity={60} style={StyleSheet.absoluteFill} />
            ),
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? tabIcons[route.name] : `${tabIcons[route.name]}-outline`}
                size={size}
                color={color}
              />
            ),
          })}
        >
          <Tab.Screen name="SalesTab" component={SalesStack} options={{ title: 'Sales' }} />
          <Tab.Screen name="IceCreamTab" component={IceCreamStack} options={{ title: 'Ice Cream' }} />
          <Tab.Screen name="HotCoffeeTab" component={HotCoffeeStack} options={{ title: 'Hot Coffee' }} />
        </Tab.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  page: {
    flex: 1,
  },
  link: {
    marginTop: 28,
  },
  tabBar: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderTopColor: colors.separator,
  },
});
