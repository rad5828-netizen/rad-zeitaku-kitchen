import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { BONUSES, level } from '../../lib/data';
import { useStore } from '../../lib/store';
import { Button, C, Page, Photo, Qr, T } from '../../lib/ui';

export default function Bonuses() {
  const { points } = useStore();
  const [open, setOpen] = useState<string>();
  return (
    <Page title="Bonuses" back>
      <View style={[T.card, { backgroundColor: C.lapis }]}>
        <Text style={{ color: C.gold, fontSize: 18, fontWeight: '700' }}>Your level: {level(points)}</Text>
        <Text style={{ color: '#fff', fontSize: 30, fontWeight: '800' }}>{points} points</Text>
        <Text style={{ color: '#fff', fontSize: 16 }}>You get 5% of every order back in points.</Text>
      </View>
      {BONUSES.map(b => (
        <View key={b.id} style={[T.card, { padding: 0 }]}>
          <Photo src={b.img} emoji="🎁" style={{ width: '100%', height: 170 }} />
          <View style={{ padding: 12 }}>
            <Text style={T.h2}>{b.title}</Text>
            <Text style={T.body}>{b.text}</Text>
            <Button title={open === b.id ? 'Hide' : 'GO'} onPress={() => setOpen(open === b.id ? undefined : b.id)} />
            {open === b.id && <View><Qr code={b.code} /><Text style={[T.h2, { textAlign: 'center' }]}>{b.code}</Text><Text style={[T.muted, { textAlign: 'center' }]}>Show this code to the waiter (demo code)</Text></View>}
          </View>
        </View>
      ))}
    </Page>
  );
}
