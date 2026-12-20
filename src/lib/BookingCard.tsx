import React from 'react';
import { Text, View } from 'react-native';
import { Booking, dateLabel, dish, kitchenStart, total, uzs } from './data';
import { C, T } from './ui';

export function BookingCard({ b }: { b: Booking }) {
  return (
    <View style={T.card}>
      <Text style={T.h2}>{b.code}  <Text style={{ color: b.status === 'cancelled' ? C.red : C.ok, fontSize: 16 }}>{b.status}</Text></Text>
      <Text style={T.body}>{dateLabel(b.date)} at {b.time}, {b.guests} guests, table {b.tableNumber}</Text>
      <Text style={T.muted}>{b.customer.name}, {b.customer.phone}</Text>
      {b.preOrder && (
        <View style={{ marginTop: 8 }}>
          {b.preOrder.items.map(i => <Text key={i.menuItemId} style={T.body}>{i.quantity} × {dish(i.menuItemId).name}</Text>)}
          <Text style={[T.body, { fontWeight: '700' }]}>Total: {uzs(total(b.preOrder))}</Text>
          <Text style={T.muted}>Kitchen starts cooking at {kitchenStart(b.time, b.preOrder)}</Text>
        </View>
      )}
    </View>
  );
}
