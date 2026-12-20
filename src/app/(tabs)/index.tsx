import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BRAND, IMG, level } from '../../lib/data';
import { useStore } from '../../lib/store';
import { Button, C, Orn, T } from '../../lib/ui';

export default function Home() {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const { user, points } = useStore();
  const tile = (emoji: string, label: string, to: '/bonuses' | '/pickup' | '/checkout') => (
    <Pressable key={label} onPress={() => router.push(to)} style={[T.card, { flex: 1, alignItems: 'center', paddingVertical: 16 }]}>
      <Text style={{ fontSize: 34 }}>{emoji}</Text>
      <Text style={[T.h2, { marginTop: 4 }]}>{label}</Text>
    </Pressable>
  );
  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.cream }}>
      <ImageBackground source={IMG.feast} style={{ height: 330, paddingTop: top + 8, paddingHorizontal: 14 }}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: '#0A1E3D99' }]} />
        <View style={T.row}>
          <Pressable onPress={() => router.navigate('/profile')} style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 22, fontWeight: '800', color: C.lapis }}>{user?.name.charAt(0).toUpperCase()}</Text>
          </Pressable>
          <Text numberOfLines={1} adjustsFontSizeToFit style={{ flex: 1, textAlign: 'center', color: '#fff', fontSize: 24, fontWeight: '800' }}>{BRAND}</Text>
          <Pressable onPress={() => Alert.alert('Notifications', 'No new notifications.')}><Text style={{ fontSize: 28 }}>🔔</Text></Pressable>
        </View>
        <View style={{ alignSelf: 'flex-start', backgroundColor: C.gold, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 4, marginTop: 12 }}>
          <Text style={{ fontWeight: '800', color: C.lapis, fontSize: 16 }}>Your level: {level(points)} · {points} pts</Text>
        </View>
        <View style={{ flex: 1, justifyContent: 'flex-end', paddingBottom: 16 }}>
          <Text style={{ color: '#fff', fontSize: 30, fontWeight: '800' }}>Plov, shashlik, samsa{'\n'}and warm non</Text>
          <Text style={{ color: C.gold, fontSize: 18, fontWeight: '700' }}>Open daily 11:00–23:00</Text>
        </View>
      </ImageBackground>
      <Orn />
      <View style={{ padding: 16 }}>
        <View style={T.row}>{tile('🎁', 'Bonuses', '/bonuses')}{tile('📍', 'Pick-up', '/pickup')}{tile('🛵', 'Delivery', '/checkout')}</View>
        <View style={{ height: 8 }} />
        <Button title="View different menus" onPress={() => router.navigate('/menu')} />
        <Button title="Book a table" light onPress={() => router.push('/book')} />
      </View>
    </ScrollView>
  );
}
