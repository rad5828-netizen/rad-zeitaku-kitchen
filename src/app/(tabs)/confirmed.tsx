import { useRouter } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';
import { BookingCard } from '../../lib/BookingCard';
import { useStore } from '../../lib/store';
import { Button, C, Page, T } from '../../lib/ui';

export default function Confirmed() {
  const router = useRouter();
  const { last } = useStore();
  return (
    <Page title="Booking confirmed">
      {last ? (
        <>
          <Text style={[T.h1, { color: C.ok }]}>✓ Your table is booked</Text>
          <Text style={T.body}>Your confirmation number is {last.code}. See you soon!</Text>
          <BookingCard b={last} />
        </>
      ) : <Text style={T.body}>No booking yet.</Text>}
      <Button title="My bookings" onPress={() => router.navigate('/bookings')} />
      <Button light title="Home" onPress={() => router.navigate('/')} />
    </Page>
  );
}
