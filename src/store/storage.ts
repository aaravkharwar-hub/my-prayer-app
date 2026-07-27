import AsyncStorage from '@react-native-async-storage/async-storage';

/** Namespaced keys for everything we persist locally. */
export const KEYS = {
  favorites: 'shruti:favorites:v1',
  recentSearches: 'shruti:recentSearches:v1',
  recentlyViewed: 'shruti:recentlyViewed:v1',
  settings: 'shruti:settings:v1',
} as const;

export async function loadJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch (e) {
    if (__DEV__) console.warn(`[storage] load failed for ${key}`, e);
    return fallback;
  }
}

export async function saveJSON<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    if (__DEV__) console.warn(`[storage] save failed for ${key}`, e);
  }
}
