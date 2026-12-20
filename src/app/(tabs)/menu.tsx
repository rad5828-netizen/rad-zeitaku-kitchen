import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { CATEGORIES, IMG, MENU, uzs } from '../../lib/data';
import { useStore } from '../../lib/store';
import { C, Chip, Page, Photo, T } from '../../lib/ui';

export default function Menu() {
  const router = useRouter();
  const { cart, setQty } = useStore();
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const list = MENU.filter(m => (cat === 'All' || m.category === cat) && m.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Page title="Menu">
      <TextInput style={{ backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.sand, borderRadius: 28, minHeight: 52, paddingHorizontal: 18, fontSize: 18 }} placeholder="🔍  Search dishes" value={q} onChangeText={setQ} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 12 }}>
        {['All', ...CATEGORIES].map(c => <Chip key={c} label={c} on={cat === c} onPress={() => setCat(c)} />)}
      </ScrollView>
      <ImageBackground source={IMG.table} style={{ height: 130, borderRadius: 16, overflow: 'hidden', justifyContent: 'flex-end' }}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: '#0A1E3D77' }]} />
        <Text style={{ color: '#fff', fontSize: 22, fontWeight: '800', padding: 12 }}>Order in advance: the kitchen starts on time</Text>
      </ImageBackground>
      <View style={[T.wrap, { justifyContent: 'space-between' }]}>
        {list.map(m => (
          <Pressable key={m.id} onPress={() => router.push({ pathname: '/dish/[id]', params: { id: m.id } })} style={[T.card, { width: '48%', padding: 0 }]}>
            <Photo src={m.img} emoji={m.emoji} style={{ width: '100%', height: 120 }} />
            <View style={{ padding: 10 }}>
              <Text style={T.h2}>{m.name}</Text>
              <Text style={T.muted}>{uzs(m.price)}</Text>
              <Pressable onPress={() => setQty(m.id, (cart[m.id] ?? 0) + 1)} style={{ position: 'absolute', right: 8, bottom: 8, width: 44, height: 44, borderRadius: 22, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 26, fontWeight: '800', color: C.lapis }}>{(cart[m.id] ?? 0) > 0 ? cart[m.id] : '+'}</Text>
              </Pressable>
            </View>
          </Pressable>
        ))}
      </View>
      {list.length === 0 && <Text style={T.body}>No dishes found.</Text>}
    </Page>
  );
}
