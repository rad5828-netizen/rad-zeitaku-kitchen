import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ImageBackground, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { BRAND, IMG } from '../lib/data';
import { useStore } from '../lib/store';
import { Button, C, Orn, T } from '../lib/ui';

const input = { backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.sand, borderRadius: 12, minHeight: 56, paddingHorizontal: 14, fontSize: 18, color: C.ink, marginVertical: 5 };

export default function SignIn() {
  const router = useRouter();
  const { login } = useStore();
  const [reg, setReg] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const go = (n: string, e: string) => { login(n, e); router.replace('/'); };
  const ok = email.includes('@') && pw.length >= 4 && (!reg || name.trim().length > 0);
  return (
    <ImageBackground source={IMG.set} style={{ flex: 1 }}>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#0A1E3Dcc' }]} />
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 70 }} keyboardShouldPersistTaps="handled">
        <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: C.gold, fontSize: 34, fontWeight: '800', textAlign: 'center' }}>{BRAND}</Text>
        <Text style={{ color: '#fff', fontSize: 18, textAlign: 'center', marginBottom: 14 }}>Xush kelibsiz · Welcome</Text>
        <Orn />
        <View style={[T.card, { marginTop: 14, padding: 16 }]}>
          <Text style={T.h1}>{reg ? 'Sign up' : 'Sign in'}</Text>
          <Button light title="Continue with Google" onPress={() => go('Guest', 'guest@gmail.com')} />
          <Button light title="Continue with Facebook" onPress={() => go('Guest', 'guest@facebook.com')} />
          {reg && <TextInput style={input} placeholder="Your name" value={name} onChangeText={setName} />}
          <TextInput style={input} placeholder="email@mail.com" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <TextInput style={input} placeholder="Password (4+ characters)" secureTextEntry value={pw} onChangeText={setPw} />
          <Button title={reg ? 'Create account' : 'Sign in'} disabled={!ok} onPress={() => go(reg ? name.trim() : email.split('@')[0], email)} />
          <Button light title={reg ? 'I already have an account' : 'Register / Sign up'} onPress={() => setReg(!reg)} />
          <Text style={T.muted}>Demo only: no real account is checked.</Text>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}
