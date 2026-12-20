import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { dateLabel, isFree, kitchenStart, MENU, nextDays, suggestTime, TABLES, TIMES, total, uzs } from '../../lib/data';
import { useStore } from '../../lib/store';
import { Button, C, Chip, Page, Photo, Stepper, T } from '../../lib/ui';

export default function Book() {
  const router = useRouter();
  const { user, bookings, book } = useStore();
  const days = nextDays();
  const [date, setDate] = useState(days[0].key);
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(4);
  const [table, setTable] = useState<number>();
  const [pre, setPre] = useState<Record<string, number>>({});
  const [phone, setPhone] = useState('');
  const slot = (fn: () => void) => { fn(); setTable(undefined); };
  const anyFree = TABLES.some(t => t.seats >= guests && isFree(t, date, time, bookings));
  const alt = anyFree ? undefined : suggestTime(date, time, guests, bookings);
  const items = MENU.filter(m => (pre[m.id] ?? 0) > 0).map(m => ({ menuItemId: m.id, quantity: pre[m.id] }));
  const ready = table !== undefined && phone.trim().length >= 9;
  const complete = () => {
    if (table === undefined) return;
    book({ customer: { name: user?.name ?? 'Guest', phone: phone.trim() }, tableNumber: table, date, time, guests, items });
    router.replace('/confirmed');
  };
  return (
    <Page title="Book a table" back hero="samsa" heroTitle="Reserve your table" heroSub="Pre-order and the kitchen starts on time">
      <Text style={T.h2}>Date</Text>
      <View style={T.wrap}>{days.map(d => <Chip key={d.key} label={d.label} on={date === d.key} onPress={() => slot(() => setDate(d.key))} />)}</View>
      <Text style={T.h2}>Time</Text>
      <View style={T.wrap}>{TIMES.map(x => <Chip key={x} label={x} on={time === x} onPress={() => slot(() => setTime(x))} />)}</View>
      <View style={[T.row, { justifyContent: 'space-between' }]}><Text style={T.h2}>Guests</Text><Stepper value={guests} onChange={g => slot(() => setGuests(Math.max(1, g)))} /></View>

      <Text style={[T.h2, { marginTop: 14 }]}>Tables · {dateLabel(date)} at {time}</Text>
      {!anyFree && <Text style={{ fontSize: 18, color: C.red, marginVertical: 6 }}>No free table for {guests} at {time}.{alt ? ` Try ${alt}.` : ' Please pick another date.'}</Text>}
      {!anyFree && alt && <Button light title={`Use ${alt} instead`} onPress={() => slot(() => setTime(alt))} />}
      {TABLES.map(t => {
        const free = isFree(t, date, time, bookings);
        const fits = t.seats >= guests;
        const on = table === t.number;
        return (
          <Pressable key={t.number} disabled={!free || !fits} onPress={() => setTable(t.number)} style={[T.card, T.row, { justifyContent: 'space-between', minHeight: 68, borderWidth: 2, borderColor: on ? C.gold : C.sand, opacity: free && fits ? 1 : 0.45 }]}>
            <Text style={T.h2}>🪑 Table {t.number} · {t.seats} seats</Text>
            <Text style={{ fontSize: 16, color: on ? C.ok : C.muted }}>{on ? '✓ chosen' : !free ? 'taken' : !fits ? 'too small' : 'free'}</Text>
          </Pressable>
        );
      })}

      <Text style={[T.h2, { marginTop: 14 }]}>Foods (pre-order)</Text>
      <Text style={T.muted}>The kitchen needs your pre-order at least 2 hours before the booking.</Text>
      {MENU.map(m => (
        <View key={m.id} style={[T.card, T.row]}>
          <Photo src={m.img} emoji={m.emoji} style={{ width: 52, height: 52, borderRadius: 10 }} />
          <View style={{ flex: 1 }}><Text style={{ fontSize: 17, fontWeight: '700', color: C.ink }}>{m.name}</Text><Text style={T.muted}>{uzs(m.price)}</Text></View>
          <Stepper value={pre[m.id] ?? 0} onChange={q => setPre({ ...pre, [m.id]: q })} />
        </View>
      ))}
      {items.length > 0 && <Text style={T.muted}>The kitchen will start cooking at {kitchenStart(time, { items })}.</Text>}
      <Text style={[T.h1, { fontSize: 24, marginTop: 6 }]}>Pre-order total: {uzs(total({ items }))}</Text>

      <TextInput style={{ backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.sand, borderRadius: 12, minHeight: 56, paddingHorizontal: 14, fontSize: 18, marginTop: 10 }} placeholder="Phone number" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
      <Button title="Complete" disabled={!ready} onPress={complete} />
      {!ready && <Text style={T.muted}>Choose a free table and enter your phone number.</Text>}
    </Page>
  );
}
