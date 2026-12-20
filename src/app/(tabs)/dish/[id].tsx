import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { MENU, uzs } from '../../../lib/data';
import { useStore } from '../../../lib/store';
import { Button, C, Page, Photo, Reveal, Stepper, T } from '../../../lib/ui';

export default function Dish() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { cart, setQty } = useStore();
  const m = MENU.find(x => x.id === id);
  if (!m) return <Page title="Dish" back><Text style={T.body}>Dish not found.</Text></Page>;
  const n = cart[m.id] ?? 0;
  return (
    <Page title={m.name} back>
      <Reveal><Photo src={m.img} emoji={m.emoji} style={{ width: '100%', height: 250, borderRadius: 22 }} /></Reveal>
      <Reveal delay={120}>
        <Text style={[T.h1, { marginTop: 12 }]}>{m.name}</Text>
        <Text style={[T.h2, { color: C.turq }]}>{uzs(m.price)}</Text>
        <Text style={[T.body, { marginVertical: 12 }]}>{m.description}</Text>
        <Text style={T.muted}>Preparation time: {m.prepMinutes} minutes</Text>
      </Reveal>
      <Reveal delay={240}>
        {n === 0 ? <Button title={`Add to orders · ${uzs(m.price)}`} onPress={() => setQty(m.id, 1)} /> : (
          <View style={[T.card, T.row, { justifyContent: 'space-between' }]}>
            <Text style={T.h2}>In your orders</Text>
            <Stepper value={n} onChange={v => setQty(m.id, v)} />
          </View>
        )}
        {n > 0 && <Button title="Open my orders" onPress={() => router.navigate('/cart')} />}
        <Button light title="Book a table" onPress={() => router.push('/book')} />
      </Reveal>
    </Page>
  );
}
