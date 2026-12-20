import { Stack } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { Intro } from '../lib/Intro';
import { StoreProvider } from '../lib/store';

export default function RootLayout() {
  const [done, setDone] = useState(false);
  const finish = useCallback(() => setDone(true), []);
  return (
    <StoreProvider>
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
        {!done && <Intro onDone={finish} />}
      </View>
    </StoreProvider>
  );
}
