import React, { useEffect, useRef } from 'react';
import { Animated, Easing, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { BRAND, IMG } from './data';
import { C, Orn } from './ui';

// Welcome screen shown for about three seconds when the app opens.
export function Intro({ onDone }: { onDone: () => void }) {
  const logo = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.timing(logo, { toValue: 1, duration: 1000, easing: Easing.out(Easing.back(1.3)), useNativeDriver: true }),
      Animated.delay(1300),
      Animated.timing(fade, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start(() => onDone());
  }, [logo, fade, onDone]);
  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade, zIndex: 20 }]}>
      <ImageBackground source={IMG.heroPlov} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: '#12356BE6' }]} />
        <Animated.View style={{ alignItems: 'center', opacity: logo, transform: [{ scale: logo.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }] }}>
          <Text style={{ fontSize: 72, color: C.gold }}>✦</Text>
          <Text style={{ fontSize: 56, fontWeight: '800', color: '#fff', letterSpacing: 6 }}>RAD</Text>
          <Text style={{ fontSize: 26, fontWeight: '700', color: C.gold, marginBottom: 18 }}>{BRAND.replace('RAD ', '')}</Text>
          <View style={{ width: 260 }}><Orn /></View>
          <Text style={{ fontSize: 20, color: '#fff', marginTop: 16 }}>Xush kelibsiz</Text>
        </Animated.View>
      </ImageBackground>
    </Animated.View>
  );
}
