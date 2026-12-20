import { useRouter } from 'expo-router';
import React, { ReactNode } from 'react';
import { Image, ImageSourcePropType, ImageStyle, Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Uzbek palette: lapis and turquoise from Samarkand tiles, gold, cream.
export const C = { lapis: '#12356B', turq: '#1B8A9A', gold: '#D9A21B', cream: '#FBF5E8', sand: '#EFE3C8', ink: '#1B2430', muted: '#6B6455', red: '#B3392B', ok: '#1B7A3D' };

export const T = StyleSheet.create({
  h1: { fontSize: 28, fontWeight: '800', color: C.lapis },
  h2: { fontSize: 20, fontWeight: '700', color: C.ink },
  body: { fontSize: 18, color: C.ink, lineHeight: 25 },
  muted: { fontSize: 16, color: C.muted },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 12, marginVertical: 6, borderWidth: 1, borderColor: C.sand, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 8 },
});

// Row of diamonds: the "kapa" motif from Uzbek ceramics and embroidery.
export const Orn = () => (
  <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8, paddingVertical: 6, backgroundColor: C.sand }}>
    {Array.from({ length: 17 }, (_, i) => <View key={i} style={{ width: 9, height: 9, backgroundColor: i % 2 ? C.gold : C.lapis, transform: [{ rotate: '45deg' }] }} />)}
  </View>
);

export function Photo({ src, emoji, style }: { src?: ImageSourcePropType; emoji: string; style: ViewStyle }) {
  if (src) return <Image source={src} style={[{ backgroundColor: C.sand }, style as ImageStyle]} resizeMode="cover" />;
  return <View style={[{ backgroundColor: C.turq, alignItems: 'center', justifyContent: 'center' }, style]}><Text style={{ fontSize: 44 }}>{emoji}</Text></View>;
}

export function Page({ title, back, right, children }: { title: string; back?: boolean; right?: ReactNode; children: ReactNode }) {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: C.cream }}>
      <View style={{ backgroundColor: C.lapis, paddingTop: top + 8, paddingBottom: 12, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center' }}>
        <Pressable onPress={() => router.back()} style={s.hb}>{back ? <Text style={s.hbt}>‹</Text> : null}</Pressable>
        <Text style={{ flex: 1, textAlign: 'center', color: '#fff', fontSize: 22, fontWeight: '800' }}>{title}</Text>
        <View style={s.hb}>{right}</View>
      </View>
      <Orn />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">{children}</ScrollView>
    </View>
  );
}

// Big buttons for older guests: at least 56 px high, 18 pt text.
export function Button({ title, onPress, light, disabled }: { title: string; onPress: () => void; light?: boolean; disabled?: boolean }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={[s.btn, light && s.btnLight, disabled && { opacity: 0.4 }]}>
      <Text style={[s.btnText, light && { color: C.lapis }]}>{title}</Text>
    </Pressable>
  );
}
export function Chip({ label, on, onPress, disabled }: { label: string; on: boolean; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={[s.chip, on && s.chipOn, disabled && { opacity: 0.4 }]}>
      <Text style={{ fontSize: 17, color: on ? C.ink : C.lapis, fontWeight: on ? '800' : '500' }}>{label}</Text>
    </Pressable>
  );
}
export function Stepper({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <View style={T.row}>
      <Pressable style={s.step} onPress={() => onChange(Math.max(0, value - 1))}><Text style={s.stepT}>−</Text></Pressable>
      <Text style={[T.h2, { minWidth: 26, textAlign: 'center' }]}>{value}</Text>
      <Pressable style={s.step} onPress={() => onChange(value + 1)}><Text style={s.stepT}>+</Text></Pressable>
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
  hb: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  hbt: { color: '#fff', fontSize: 36, marginTop: -4 },
  btn: { minHeight: 56, borderRadius: 14, backgroundColor: C.lapis, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, marginVertical: 6, borderBottomWidth: 3, borderBottomColor: C.gold },
  btnLight: { backgroundColor: '#fff', borderWidth: 2, borderColor: C.lapis },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  chip: { minHeight: 46, paddingHorizontal: 16, borderRadius: 23, borderWidth: 1.5, borderColor: C.lapis, backgroundColor: '#fff', justifyContent: 'center' },
  chipOn: { backgroundColor: C.gold, borderColor: C.gold },
  step: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.lapis, alignItems: 'center', justifyContent: 'center' },
  stepT: { color: '#fff', fontSize: 24, fontWeight: '700' },
});
