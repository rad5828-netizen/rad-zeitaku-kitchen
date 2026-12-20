import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';
import { MENU, uzs } from '../../../lib/data';
import { useStore } from '../../../lib/store';
import { Button, C, Page, Photo, T } from '../../../lib/ui';

export default function Dish() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { cart, setQty } = useStore();
  const m = MENU.find(x => x.id === id);
  if (!m) return <Page title="Dish" back><Text style={T.body}>Dish not found.</Text></Page>;
  const n = cart[m.id] ?? 0;
  return (
    <Page title={m.name} back>
      <Photo src={m.img} emoji={m.emoji} style={{ width: '100%', height: 240, borderRadius: 18 }} />
      <Text style={[T.h1, { marginTop: 12 }]}>{m.name}</Text>
      <Text style={[T.h2, { color: C.turq }]}>{uzs(m.price)}</Text>
      <Text style={[T.body, { marginVertical: 12 }]}>{m.description}</Text>
      <Text style={T.muted}>Preparation time: {m.prepMinutes} minutes</Text>
      <Button title={`Add to orders · ${uzs(m.price)}`} onPress={() => setQty(m.id, n + 1)} />
      {n > 0 && <Button light title={`${n} in your orders: open orders`} onPress={() => router.navigate('/cart')} />}
      <Button light title="Book a table" onPress={() => router.push('/book')} />
    </Page>
  );
}
