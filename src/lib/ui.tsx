import React, { ReactNode, useEffect, useRef } from 'react';
import { Animated, Easing, Image, ImageSourcePropType, ImageStyle, Pressable, ScrollView, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IMG } from './data';

// Uzbek palette: lapis and turquoise from Samarkand tiles, gold, warm cream.
export const C = { lapis: '#12356B', turq: '#1B8A9A', gold: '#D9A21B', cream: '#FFF8EA', sand: '#F0E4C8', ink: '#1B2430', muted: '#6B6455', red: '#B3392B', ok: '#1B7A3D' };

export const T = StyleSheet.create({
  h1: { fontSize: 28, fontWeight: '800', color: C.lapis },
  h2: { fontSize: 21, fontWeight: '700', color: C.ink },
  body: { fontSize: 18, color: C.ink, lineHeight: 26 },
  muted: { fontSize: 16, color: C.muted },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 14, marginVertical: 7, borderWidth: 1, borderColor: C.sand, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginVertical: 8 },
});

const AP = Animated.createAnimatedComponent(Pressable);

// Pressable that shrinks a little when touched: a soft, smooth press feeling.
export function Press({ children, style, onPress, disabled }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void; disabled?: boolean }) {
  const s = useRef(new Animated.Value(1)).current;
  const to = (v: number) => Animated.spring(s, { toValue: v, useNativeDriver: true, speed: 40, bounciness: 6 }).start();
  return (
    <AP onPress={onPress} disabled={disabled} hitSlop={8} onPressIn={() => to(0.95)} onPressOut={() => to(1)} style={[style, { transform: [{ scale: s }] }]}>
      {children}
    </AP>
  );
}

// Fades in and slides up. Use delay to make lists appear one after another.
export function Reveal({ children, delay = 0, style }: { children: ReactNode; delay?: number; style?: StyleProp<ViewStyle> }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.timing(v, { toValue: 1, duration: 450, delay, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(); }, [v, delay]);
  return <Animated.View style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>{children}</Animated.View>;
}

// Row of diamonds: the "kapa" motif from Uzbek ceramics and embroidery.
export const Orn = () => (
  <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8, paddingVertical: 6, backgroundColor: C.sand }}>
    {Array.from({ length: 17 }, (_, i) => <View key={i} style={{ width: 9, height: 9, backgroundColor: i % 2 ? C.gold : C.lapis, transform: [{ rotate: '45deg' }] }} />)}
  </View>
);

export function Photo({ src, emoji, style }: { src?: ImageSourcePropType; emoji: string; style: ViewStyle }) {
  if (src) return <Image source={src} style={[{ backgroundColor: C.sand }, style as ImageStyle]} resizeMode="cover" />;
  return (
    <View style={[{ backgroundColor: C.lapis, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Text style={{ fontSize: 46 }}>{emoji}</Text>
      <View style={{ position: 'absolute', bottom: 8, flexDirection: 'row', gap: 6 }}>
        {[0, 1, 2, 3, 4].map(i => <View key={i} style={{ width: 7, height: 7, backgroundColor: i % 2 ? '#fff' : C.gold, transform: [{ rotate: '45deg' }] }} />)}
      </View>
    </View>
  );
}

const HEROES = { plov: IMG.heroPlov, samsa: IMG.heroSamsa, feast: IMG.feast, set: IMG.set };
export type HeroKey = keyof typeof HEROES;

// Photo banner whose picture slowly zooms in and out.
export function Hero({ src, title, sub, height = 160 }: { src: ImageSourcePropType; title: string; sub?: string; height?: number }) {
  const z = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(z, { toValue: 1, duration: 7000, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      Animated.timing(z, { toValue: 0, duration: 7000, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [z]);
  return (
    <View style={{ height, borderRadius: 22, overflow: 'hidden', marginBottom: 14, backgroundColor: C.sand }}>
      <Animated.Image source={src} resizeMode="cover" style={{ width: '100%', height: '100%', transform: [{ scale: z.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] }) }] }} />
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#0A1E3D88' }}>
        <Text style={{ color: '#fff', fontSize: 24, fontWeight: '800' }}>{title}</Text>
        {sub ? <Text style={{ color: '#F4D27A', fontSize: 16, fontWeight: '600' }}>{sub}</Text> : null}
      </View>
    </View>
  );
}

export function Page({ title, back, right, hero, heroTitle, heroSub, children }: { title: string; back?: boolean; right?: ReactNode; hero?: HeroKey; heroTitle?: string; heroSub?: string; children: ReactNode }) {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: C.cream }}>
      <View style={{ backgroundColor: C.lapis, paddingTop: top + 8, paddingBottom: 12, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center' }}>
        <Pressable onPress={() => router.back()} style={s.hb}>{back ? <Text style={s.hbt}>‹</Text> : null}</Pressable>
        <Text style={{ flex: 1, textAlign: 'center', color: '#fff', fontSize: 23, fontWeight: '800' }}>{title}</Text>
        <View style={s.hb}>{right}</View>
      </View>
      <Orn />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        {hero ? <Reveal><Hero src={HEROES[hero]} title={heroTitle ?? title} sub={heroSub} /></Reveal> : null}
        {children}
      </ScrollView>
    </View>
  );
}

// Big buttons: at least 64 px high with 20 pt text, easy to press with a thumb.
export function Button({ title, onPress, light, disabled }: { title: string; onPress: () => void; light?: boolean; disabled?: boolean }) {
  return (
    <Press onPress={onPress} disabled={disabled} style={[s.btn, light && s.btnLight, disabled && { opacity: 0.4 }]}>
      <Text style={[s.btnText, light && { color: C.lapis }]}>{title}</Text>
    </Press>
  );
}
export function Chip({ label, on, onPress, disabled }: { label: string; on: boolean; onPress: () => void; disabled?: boolean }) {
  return (
    <Press onPress={onPress} disabled={disabled} style={[s.chip, on && s.chipOn, disabled && { opacity: 0.4 }]}>
      <Text style={{ fontSize: 18, color: on ? C.ink : C.lapis, fontWeight: on ? '800' : '500' }}>{label}</Text>
    </Press>
  );
}
export function Stepper({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const pop = useRef(new Animated.Value(1)).current;
  useEffect(() => { Animated.sequence([Animated.timing(pop, { toValue: 1.4, duration: 90, useNativeDriver: true }), Animated.spring(pop, { toValue: 1, useNativeDriver: true })]).start(); }, [value, pop]);
  return (
    <View style={T.row}>
      <Press style={s.step} onPress={() => onChange(Math.max(0, value - 1))}><Text style={s.stepT}>−</Text></Press>
      <Animated.Text style={[T.h2, { minWidth: 30, textAlign: 'center', fontSize: 24, transform: [{ scale: pop }] }]}>{value}</Animated.Text>
      <Press style={s.step} onPress={() => onChange(value + 1)}><Text style={s.stepT}>+</Text></Press>
    </View>
  );
}

// Demo QR look-alike (not scannable): the pattern is made from the code text.
export function Qr({ code }: { code: string }) {
  let h = 7;
  for (const ch of code) h = (h * 31 + ch.charCodeAt(0)) % 1000003;
  const n = 13;
  const rows = Array.from({ length: n }, (_, y) => Array.from({ length: n }, (_, x) => {
    if ((x < 3 && y < 3) || (x > n - 4 && y < 3) || (x < 3 && y > n - 4)) return true;
    h = (h * 1103515245 + 12345) % 2147483648;
    return (h >> 8) % 2 === 0;
  }));
  return (
    <View style={{ alignSelf: 'center', padding: 10, backgroundColor: '#fff', borderRadius: 10, marginVertical: 8 }}>
      {rows.map((r, y) => <View key={y} style={{ flexDirection: 'row' }}>{r.map((on, x) => <View key={x} style={{ width: 14, height: 14, backgroundColor: on ? C.lapis : '#fff' }} />)}</View>)}
    </View>
  );
}

const s = StyleSheet.create({
  hb: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  hbt: { color: '#fff', fontSize: 38, marginTop: -4 },
  btn: { minHeight: 64, borderRadius: 18, backgroundColor: C.lapis, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, marginVertical: 7, borderBottomWidth: 3, borderBottomColor: C.gold },
  btnLight: { backgroundColor: '#fff', borderWidth: 2, borderColor: C.lapis },
  btnText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  chip: { minHeight: 54, paddingHorizontal: 20, borderRadius: 27, borderWidth: 1.5, borderColor: C.lapis, backgroundColor: '#fff', justifyContent: 'center' },
  chipOn: { backgroundColor: C.gold, borderColor: C.gold },
  step: { width: 52, height: 52, borderRadius: 26, backgroundColor: C.lapis, alignItems: 'center', justifyContent: 'center' },
  stepT: { color: '#fff', fontSize: 30, fontWeight: '700', marginTop: -2 },
});
