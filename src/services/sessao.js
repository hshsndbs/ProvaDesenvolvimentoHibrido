import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Na web o SecureStore nao existe: o token fica so em memoria
let tokenEmMemoria = null;

function gerarToken() {
  const aleatorio =
    globalThis.crypto?.randomUUID?.() ??
    `${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
  return `tok_${aleatorio}`;
}

export async function entrar(email) {
  const token = gerarToken(); // sem e-mail e sem timestamp
  await AsyncStorage.removeItem('token'); // apaga o token antigo em texto puro
  if (Platform.OS === 'web') {
    tokenEmMemoria = token;
  } else {
    await SecureStore.setItemAsync('token', token);
  }
  return token;
}

export async function obterToken() {
  if (Platform.OS === 'web') return tokenEmMemoria;
  return SecureStore.getItemAsync('token');
}
