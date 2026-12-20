import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { CATEGORIES, MENU, uzs } from '../../lib/data';
import { useStore } from '../../lib/store';
import { C, Chip, Page, Photo, Press, Reveal, Stepper, T } from '../../lib/ui';

export default function Menu() {
  const router = useRouter();
  const { cart, setQty } = useStore();
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const list = MENU.filter(m => (cat === 'All' || m.category === cat) && m.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Page title="Menu" hero="samsa" heroTitle="Order in advance" heroSub="The kitchen starts cooking on time">
      <TextInput style={{ backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.sand, borderRadius: 30, minHeight: 58, paddingHorizontal: 20, fontSize: 18 }} placeholder="🔍  Search dishes" value={q} onChangeText={setQ} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingVertical: 12 }}>
        {['All', ...CATEGORIES].map(c => <Chip key={c} label={c} on={cat === c} onPress={() => setCat(c)} />)}
      </ScrollView>
      <View style={[T.wrap, { justifyContent: 'space-between' }]}>
        {list.map((m, i) => {
          const n = cart[m.id] ?? 0;
          return (
            <Reveal key={m.id} delay={(i % 8) * 70} style={{ width: '48%' }}>
              <Press onPress={() => router.push({ pathname: '/dish/[id]', params: { id: m.id } })} style={[T.card, { padding: 0, marginVertical: 0 }]}>
                <Photo src={m.img} emoji={m.emoji} style={{ width: '100%', height: 130 }} />
                <View style={{ padding: 10, gap: 4 }}>
                  <Text style={T.h2} numberOfLines={2}>{m.name}</Text>
                  <Text style={T.muted}>{uzs(m.price)}</Text>
                  <View style={{ alignItems: 'flex-end', marginTop: 4 }}>
                    {n > 0 ? <Stepper value={n} onChange={v => setQty(m.id, v)} /> : (
                      <Press onPress={() => setQty(m.id, 1)} style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ fontSize: 32, fontWeight: '800', color: C.lapis, marginTop: -2 }}>+</Text>
                      </Press>
                    )}
                  </View>
                </View>
              </Press>
            </Reveal>
          );
        })}
      </View>
      {list.length === 0 && <Text style={T.body}>No dishes found.</Text>}
    </Page>
  );
}
