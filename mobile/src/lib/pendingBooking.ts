import AsyncStorage from '@react-native-async-storage/async-storage';
import type { BookingRequest } from '../api/client';

const STORAGE_KEY = 'pendingBooking';

export async function loadPending(): Promise<BookingRequest | null> {
  const value = await AsyncStorage.getItem(STORAGE_KEY);
  return value ? JSON.parse(value) : null;
}

export const savePending = (request: BookingRequest) =>
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(request));

export const clearPending = () => AsyncStorage.removeItem(STORAGE_KEY);
