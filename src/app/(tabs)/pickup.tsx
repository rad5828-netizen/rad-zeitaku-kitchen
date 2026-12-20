import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { BRANCHES } from '../../lib/data';
import { Button, C, Page, T } from '../../lib/ui';

export default function Pickup() {
  const router = useRouter();
  const [sel, setSel] = useState(BRANCHES[0].id);
  return (
    <Page title="Pick-up" back hero="feast" heroTitle="Come and get it" heroSub="Pick your branch">
      <Text style={T.h2}>Our branches</Text>
      <View style={{ height: 280, borderRadius: 16, backgroundColor: '#CFE6E3', marginVertical: 10, overflow: 'hidden', borderWidth: 2, borderColor: C.lapis }}>
        <View style={{ position: 'absolute', left: -40, top: 130, width: 520, height: 14, backgroundColor: '#fff', transform: [{ rotate: '-14deg' }] }} />
        <View style={{ position: 'absolute', left: 150, top: -30, width: 14, height: 360, backgroundColor: '#fff', transform: [{ rotate: '12deg' }] }} />
        <Text style={{ position: 'absolute', right: 8, bottom: 6, color: C.muted }}>Map (demo drawing)</Text>
        {BRANCHES.map(b => (
          <Pressable key={b.id} onPress={() => setSel(b.id)} style={{ position: 'absolute', left: `${b.x * 100}%`, top: `${b.y * 100}%` }}>
            <Text style={{ fontSize: sel === b.id ? 44 : 30 }}>📍</Text>
          </Pressable>
        ))}
      </View>
      {BRANCHES.map(b => (
        <Pressable key={b.id} onPress={() => setSel(b.id)} style={[T.card, { borderWidth: 2, borderColor: sel === b.id ? C.gold : C.sand }]}>
          <Text style={T.h2}>{b.name}</Text>
          <Text style={T.muted}>{b.address} · open daily 11:00–23:00</Text>
        </Pressable>
      ))}
      <Button title="Order dish" onPress={() => router.navigate('/menu')} />
    </Page>
  );
}
