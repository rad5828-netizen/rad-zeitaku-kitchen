import { useRouter } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { BookingCard } from '../../lib/BookingCard';
import { useStore } from '../../lib/store';
import { Button, Page, T } from '../../lib/ui';

export default function Bookings() {
  const router = useRouter();
  const { bookings, cancel } = useStore();
  return (
    <Page title="Bookings" hero="plov" heroTitle="Your tables" heroSub="Book ahead, eat on time">
      {bookings.length === 0 && <Text style={[T.body, { marginBottom: 8 }]}>No bookings yet. Book a table and pre-order your dishes.</Text>}
      {bookings.map(b => (
        <View key={b.id}>
          <BookingCard b={b} />
          {b.status === 'confirmed' && <Button light title="Cancel this booking" onPress={() => cancel(b.id)} />}
        </View>
      ))}
      <Button title="Book a new table" onPress={() => router.push('/book')} />
    </Page>
  );
}
