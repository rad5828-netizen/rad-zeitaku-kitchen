import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../../lib/store';
import { C } from '../../lib/ui';

const icon = (e: string, big?: boolean) => () => <Text style={{ fontSize: big ? 34 : 28 }}>{e}</Text>;

export default function TabLayout() {
  const { user, cartCount } = useStore();
  const { bottom } = useSafeAreaInsets();
  if (!user) return <Redirect href="/signin" />;
  // The bar sits above the phone's own buttons (bottom inset), so the tabs are never covered.
  // href: null keeps a screen out of the bar (we open it with buttons).
  const hidden = { href: null };
  return (
    <Tabs screenOptions={{ headerShown: false, animation: 'fade', tabBarActiveTintColor: C.gold, tabBarInactiveTintColor: '#B9C6DD', tabBarStyle: { backgroundColor: C.lapis, height: 72 + bottom, paddingBottom: bottom + 6, paddingTop: 8 }, tabBarLabelStyle: { fontSize: 14, fontWeight: '600' } }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('🏠') }} />
      <Tabs.Screen name="bookings" options={{ title: 'Bookings', tabBarIcon: icon('📅') }} />
      <Tabs.Screen name="cart" options={{ title: 'Orders', tabBarIcon: icon('🧺', true), tabBarBadge: cartCount > 0 ? cartCount : undefined }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: icon('📖') }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: icon('👤') }} />
      <Tabs.Screen name="dish/[id]" options={hidden} />
      <Tabs.Screen name="book" options={hidden} />
      <Tabs.Screen name="bonuses" options={hidden} />
      <Tabs.Screen name="pickup" options={hidden} />
      <Tabs.Screen name="checkout" options={hidden} />
      <Tabs.Screen name="confirmed" options={hidden} />
    </Tabs>
  );
}
