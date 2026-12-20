import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Linking, Pressable, Text, View } from 'react-native';
import { level } from '../../lib/data';
import { useStore } from '../../lib/store';
import { C, Page, T } from '../../lib/ui';

export default function Profile() {
  const router = useRouter();
  const { user, points, logout, bookings } = useStore();
  const soon = (t: string) => () => Alert.alert(t, 'Not in the first version.');
  const rows: [string, string, () => void][] = [
    ['🧾', 'My orders', soon('My orders')], ['📅', `My bookings (${bookings.length})`, () => router.navigate('/bookings')],
    ['🎁', 'Bonuses', () => router.push('/bonuses')], ['📍', 'My addresses', () => router.push('/checkout')],
    ['💳', 'My cards', soon('My cards')], ['👤', 'Personal data', soon('Personal data')],
    ['☎️', 'Contact us', () => Linking.openURL('tel:+998712000000')], ['⭐', 'Favourites', soon('Favourites')],
    ['🚪', 'Leave profile', logout],
  ];
  return (
    <Page title="Profile" hero="feast" heroTitle="Xush kelibsiz" heroSub="Welcome to RAD Zeitaku Kitchen">
      <View style={[T.card, T.row, { padding: 16 }]}>
        <View style={{ width: 70, height: 70, borderRadius: 35, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 32, fontWeight: '800', color: C.lapis }}>{user?.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={T.h1}>{user?.name}</Text>
          <Text style={T.muted}>{user?.email}</Text>
          <Text style={{ fontSize: 17, fontWeight: '800', color: C.turq }}>Level {level(points)} · {points} pts</Text>
        </View>
      </View>
      {rows.map(([e, label, fn]) => (
        <Pressable key={label} onPress={fn} style={[T.card, T.row, { minHeight: 60 }]}>
          <Text style={{ fontSize: 24 }}>{e}</Text><Text style={[T.body, { flex: 1 }]}>{label}</Text><Text style={{ fontSize: 24, color: C.muted }}>›</Text>
        </Pressable>
      ))}
    </Page>
  );
}
