import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Alert, Animated, Easing, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BRAND, IMG, level } from '../../lib/data';
import { useStore } from '../../lib/store';
import { Button, C, Orn, Press, Reveal, T } from '../../lib/ui';

export default function Home() {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const { user, points } = useStore();
  const z = useRef(new Animated.Value(0)).current;
  const bell = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const zoom = Animated.loop(Animated.sequence([
      Animated.timing(z, { toValue: 1, duration: 8000, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      Animated.timing(z, { toValue: 0, duration: 8000, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    ]));
    zoom.start();
    const ring = Animated.loop(Animated.sequence([
      Animated.delay(3500),
      Animated.timing(bell, { toValue: 1, duration: 120, useNativeDriver: true }),
      Animated.timing(bell, { toValue: -1, duration: 160, useNativeDriver: true }),
      Animated.timing(bell, { toValue: 0, duration: 120, useNativeDriver: true }),
    ]));
    ring.start();
    return () => { zoom.stop(); ring.stop(); };
  }, [z, bell]);
  const tile = (emoji: string, label: string, to: '/bonuses' | '/pickup' | '/checkout', i: number) => (
    <Reveal key={label} delay={250 + i * 120} style={{ flex: 1 }}>
      <Press onPress={() => router.push(to)} style={[T.card, { alignItems: 'center', paddingVertical: 18, minHeight: 110 }]}>
        <Text style={{ fontSize: 38 }}>{emoji}</Text>
        <Text style={[T.h2, { marginTop: 4 }]}>{label}</Text>
      </Press>
    </Reveal>
  );
  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.cream }}>
      <View style={{ height: 360, overflow: 'hidden', backgroundColor: C.lapis }}>
        <Animated.Image source={IMG.heroPlov} resizeMode="cover" style={{ position: 'absolute', width: '100%', height: '100%', transform: [{ scale: z.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] }) }] }} />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: '#0A1E3D55' }]} />
        <View style={{ paddingTop: top + 8, paddingHorizontal: 14, flex: 1 }}>
          <View style={T.row}>
            <Pressable onPress={() => router.navigate('/profile')} style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: '800', color: C.lapis }}>{user?.name.charAt(0).toUpperCase()}</Text>
            </Pressable>
            <Text numberOfLines={1} adjustsFontSizeToFit style={{ flex: 1, textAlign: 'center', color: '#fff', fontSize: 24, fontWeight: '800' }}>{BRAND}</Text>
            <Pressable onPress={() => Alert.alert('Notifications', 'No new notifications.')} style={{ width: 52, height: 52, alignItems: 'center', justifyContent: 'center' }}>
              <Animated.Text style={{ fontSize: 30, transform: [{ rotate: bell.interpolate({ inputRange: [-1, 1], outputRange: ['-18deg', '18deg'] }) }] }}>🔔</Animated.Text>
            </Pressable>
          </View>
          <Reveal delay={150}>
            <View style={{ alignSelf: 'flex-start', backgroundColor: C.gold, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 6, marginTop: 12 }}>
              <Text style={{ fontWeight: '800', color: C.lapis, fontSize: 17 }}>Level {level(points)} · {points} pts</Text>
            </View>
          </Reveal>
          <View style={{ flex: 1, justifyContent: 'flex-end', paddingBottom: 18 }}>
            <Reveal delay={300}>
              <Text style={{ color: '#fff', fontSize: 32, fontWeight: '800', textShadowColor: '#000A', textShadowRadius: 6 }}>Plov, shashlik, samsa{'\n'}and warm non</Text>
              <Text style={{ color: '#F4D27A', fontSize: 19, fontWeight: '700' }}>Open daily 11:00–23:00</Text>
            </Reveal>
          </View>
        </View>
      </View>
      <Orn />
      <View style={{ padding: 16 }}>
        <View style={T.row}>{tile('🎁', 'Bonuses', '/bonuses', 0)}{tile('📍', 'Pick-up', '/pickup', 1)}{tile('🛵', 'Delivery', '/checkout', 2)}</View>
        <Reveal delay={650}>
          <Button title="View different menus" onPress={() => router.navigate('/menu')} />
          <Button title="Book a table" light onPress={() => router.push('/book')} />
        </Reveal>
      </View>
    </ScrollView>
  );
}
