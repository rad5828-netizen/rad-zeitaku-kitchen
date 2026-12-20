import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { BRANCHES, MENU, uzs } from '../../lib/data';
import { useStore } from '../../lib/store';
import { Button, C, Chip, Page, T } from '../../lib/ui';

const input = { backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.sand, borderRadius: 12, minHeight: 52, paddingHorizontal: 14, fontSize: 18, color: C.ink, marginVertical: 4 };

export default function Checkout() {
  const router = useRouter();
  const { cart, clearCart, addresses, addAddress, earn } = useStore();
  const [mode, setMode] = useState<'Delivery' | 'Pick-up'>('Delivery');
  const [addrId, setAddrId] = useState<string>();
  const [branch, setBranch] = useState(BRANCHES[0].id);
  const [adding, setAdding] = useState(false);
  const [f, setF] = useState({ name: '', line: '', entrance: '', apartment: '', floor: '', comment: '' });
  const [done, setDone] = useState<string>();
  const sum = MENU.reduce((s, m) => s + m.price * (cart[m.id] ?? 0), 0);
  const save = () => {
    addAddress({ name: f.name || 'Address', line: f.line, details: `Entrance ${f.entrance || '-'}, apt ${f.apartment || '-'}, floor ${f.floor || '-'}. ${f.comment}` });
    setAdding(false);
    setF({ name: '', line: '', entrance: '', apartment: '', floor: '', comment: '' });
  };
  if (done) return (
    <Page title="Order placed">
      <Text style={[T.h1, { color: C.ok }]}>✓ Thank you!</Text>
      <Text style={T.body}>Your order {done} is accepted. Pay when you receive it. You earned {Math.floor(sum * 0.05)} bonus points.</Text>
      <Button title="Back to home" onPress={() => router.navigate('/')} />
    </Page>
  );
  const ready = sum > 0 && (mode === 'Pick-up' || addrId !== undefined);
  return (
    <Page title={mode} back hero="set" heroTitle="Fresh from our kitchen" heroSub="Pay when you receive your order">
      <View style={T.wrap}>{(['Delivery', 'Pick-up'] as const).map(x => <Chip key={x} label={x} on={mode === x} onPress={() => setMode(x)} />)}</View>
      {mode === 'Delivery' ? (
        <View>
          <Text style={T.h2}>Select your address</Text>
          {addresses.map(a => (
            <Pressable key={a.id} onPress={() => setAddrId(a.id)} style={[T.card, { borderColor: addrId === a.id ? C.gold : C.sand, borderWidth: 2 }]}>
              <Text style={T.h2}>📍 {a.name}{addrId === a.id ? '  ✓' : ''}</Text>
              <Text style={T.body}>{a.line}</Text>
              <Text style={T.muted}>{a.details}</Text>
            </Pressable>
          ))}
          {adding ? (
            <View style={T.card}>
              <Text style={T.h2}>Confirm address</Text>
              <TextInput style={input} placeholder="Address" value={f.line} onChangeText={line => setF({ ...f, line })} />
              <TextInput style={input} placeholder="Name of the address (Home, Work)" value={f.name} onChangeText={name => setF({ ...f, name })} />
              <View style={T.row}>
                {(['entrance', 'apartment', 'floor'] as const).map(k => <TextInput key={k} style={[input, { flex: 1 }]} placeholder={k} keyboardType="number-pad" value={f[k]} onChangeText={v => setF({ ...f, [k]: v })} />)}
              </View>
              <TextInput style={input} placeholder="Comment for the courier" value={f.comment} onChangeText={comment => setF({ ...f, comment })} />
              <View style={{ height: 110, borderRadius: 12, backgroundColor: '#CFE6E3', alignItems: 'center', justifyContent: 'center', marginVertical: 6 }}><Text style={T.muted}>🗺️ Map (demo drawing)</Text></View>
              <Button title="Save address" disabled={f.line.trim().length === 0} onPress={save} />
            </View>
          ) : <Button light title="Add address" onPress={() => setAdding(true)} />}
        </View>
      ) : (
        <View>
          <Text style={T.h2}>Our branches</Text>
          {BRANCHES.map(b => (
            <Pressable key={b.id} onPress={() => setBranch(b.id)} style={[T.card, { borderColor: branch === b.id ? C.gold : C.sand, borderWidth: 2 }]}>
              <Text style={T.h2}>📍 {b.name}{branch === b.id ? '  ✓' : ''}</Text>
              <Text style={T.muted}>{b.address} · open daily 11:00–23:00</Text>
            </Pressable>
          ))}
        </View>
      )}
      <View style={[T.row, { justifyContent: 'space-between', marginTop: 10 }]}><Text style={T.h2}>Total</Text><Text style={[T.h1, { fontSize: 24 }]}>{uzs(sum)}</Text></View>
      <Button title="Place order (pay on receipt)" disabled={!ready} onPress={() => { earn(Math.floor(sum * 0.05)); clearCart(); setDone('SRK-' + Math.floor(1000 + Math.random() * 9000)); }} />
      {sum === 0 && <Text style={T.muted}>Your orders are empty: add dishes from the menu first.</Text>}
    </Page>
  );
}
