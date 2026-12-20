import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { dish, MENU, uzs } from '../../lib/data';
import { useStore } from '../../lib/store';
import { Button, C, Page, Photo, Stepper, T } from '../../lib/ui';

export default function Cart() {
  const router = useRouter();
  const { cart, setQty, clearCart } = useStore();
  const items = MENU.filter(m => (cart[m.id] ?? 0) > 0);
  const sum = items.reduce((s, m) => s + m.price * cart[m.id], 0);
  const trash = items.length > 0 ? <Pressable onPress={() => Alert.alert('Clear orders?', '', [{ text: 'Cancel' }, { text: 'Clear', style: 'destructive', onPress: clearCart }])}><Text style={{ fontSize: 26 }}>🗑️</Text></Pressable> : null;
  return (
    <Page title="Your orders" right={trash} hero="set" heroTitle="Your orders" heroSub="Fresh and hot, just for you">
      {items.length === 0 && (
        <View>
          <Text style={[T.body, { marginBottom: 12 }]}>Your orders are empty. Choose something tasty from the menu.</Text>
          <Button title="View menu" onPress={() => router.navigate('/menu')} />
        </View>
      )}
      {items.map(m => (
        <View key={m.id} style={[T.card, T.row]}>
          <Photo src={m.img} emoji={m.emoji} style={{ width: 84, height: 84, borderRadius: 12 }} />
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={T.h2}>{m.name}</Text>
            <Stepper value={cart[m.id]} onChange={q => setQty(m.id, q)} />
            <Text style={[T.muted, { textAlign: 'right' }]}>{uzs(m.price * cart[m.id])}</Text>
          </View>
        </View>
      ))}
      {items.length > 0 && (
        <View style={{ marginTop: 12 }}>
          <View style={[T.row, { justifyContent: 'space-between' }]}><Text style={T.body}>Bonus</Text><Text style={[T.body, { color: C.ok }]}>+{Math.floor(sum * 0.05)} pts</Text></View>
          <View style={[T.row, { justifyContent: 'space-between' }]}><Text style={T.h2}>Total</Text><Text style={[T.h1, { fontSize: 24 }]}>{uzs(sum)}</Text></View>
          <Button title="Proceed with payment" onPress={() => router.push('/checkout')} />
        </View>
      )}
    </Page>
  );
}
