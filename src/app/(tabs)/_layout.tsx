import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';
import { useStore } from '../../lib/store';
import { C } from '../../lib/ui';

const icon = (e: string, big?: boolean) => () => <Text style={{ fontSize: big ? 30 : 22 }}>{e}</Text>;

export default function TabLayout() {
  const { user, cartCount } = useStore();
  if (!user) return <Redirect href="/signin" />;
  // The tab bar stays on every screen. href: null keeps a screen out of the bar (we open it with buttons).
  const hidden = { href: null };
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: C.gold, tabBarInactiveTintColor: '#B9C6DD', tabBarStyle: { backgroundColor: C.lapis, height: 70, paddingBottom: 8, paddingTop: 4 }, tabBarLabelStyle: { fontSize: 13 } }}>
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
    </Tabs>
  );
}
