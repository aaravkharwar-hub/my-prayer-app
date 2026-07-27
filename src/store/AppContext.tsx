import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import { KEYS, loadJSON, saveJSON } from './storage';
import { darkPalette, lightPalette, Palette } from '@/theme/colors';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface Settings {
  themeMode: ThemeMode;
  /** Multiplier applied to base font sizes (accessibility). */
  fontScale: number;
}

const DEFAULT_SETTINGS: Settings = { themeMode: 'system', fontScale: 1 };
const MAX_RECENT_SEARCHES = 12;
const MAX_RECENTLY_VIEWED = 20;

interface AppState {
  ready: boolean;

  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;

  recentSearches: string[];
  addRecentSearch: (q: string) => void;
  removeRecentSearch: (q: string) => void;
  clearRecentSearches: () => void;

  recentlyViewed: string[];
  addRecentlyViewed: (id: string) => void;

  settings: Settings;
  setThemeMode: (mode: ThemeMode) => void;
  setFontScale: (scale: number) => void;

  isDark: boolean;
  colors: Palette;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();

  const [ready, setReady] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);

  // Hydrate from disk once on mount.
  useEffect(() => {
    let alive = true;
    (async () => {
      const [f, rs, rv, s] = await Promise.all([
        loadJSON<string[]>(KEYS.favorites, []),
        loadJSON<string[]>(KEYS.recentSearches, []),
        loadJSON<string[]>(KEYS.recentlyViewed, []),
        loadJSON<Settings>(KEYS.settings, DEFAULT_SETTINGS),
      ]);
      if (!alive) return;
      setFavorites(f);
      setRecentSearches(rs);
      setRecentlyViewed(rv);
      setSettings({ ...DEFAULT_SETTINGS, ...s });
      setReady(true);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [id, ...prev];
      saveJSON(KEYS.favorites, next);
      return next;
    });
  }, []);

  const addRecentSearch = useCallback((q: string) => {
    const query = q.trim();
    if (!query) return;
    setRecentSearches((prev) => {
      const next = [query, ...prev.filter((x) => x.toLowerCase() !== query.toLowerCase())].slice(
        0,
        MAX_RECENT_SEARCHES
      );
      saveJSON(KEYS.recentSearches, next);
      return next;
    });
  }, []);

  const removeRecentSearch = useCallback((q: string) => {
    setRecentSearches((prev) => {
      const next = prev.filter((x) => x.toLowerCase() !== q.toLowerCase());
      saveJSON(KEYS.recentSearches, next);
      return next;
    });
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    saveJSON(KEYS.recentSearches, []);
  }, []);

  const addRecentlyViewed = useCallback((id: string) => {
    setRecentlyViewed((prev) => {
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, MAX_RECENTLY_VIEWED);
      saveJSON(KEYS.recentlyViewed, next);
      return next;
    });
  }, []);

  const persistSettings = useCallback((next: Settings) => {
    setSettings(next);
    saveJSON(KEYS.settings, next);
  }, []);

  const setThemeMode = useCallback(
    (themeMode: ThemeMode) => persistSettings({ ...settings, themeMode }),
    [persistSettings, settings]
  );
  const setFontScale = useCallback(
    (fontScale: number) => persistSettings({ ...settings, fontScale }),
    [persistSettings, settings]
  );

  const isDark =
    settings.themeMode === 'system'
      ? systemScheme === 'dark'
      : settings.themeMode === 'dark';
  const colors = isDark ? darkPalette : lightPalette;

  const value = useMemo<AppState>(
    () => ({
      ready,
      favorites,
      isFavorite: (id) => favorites.includes(id),
      toggleFavorite,
      recentSearches,
      addRecentSearch,
      removeRecentSearch,
      clearRecentSearches,
      recentlyViewed,
      addRecentlyViewed,
      settings,
      setThemeMode,
      setFontScale,
      isDark,
      colors,
    }),
    [
      ready,
      favorites,
      toggleFavorite,
      recentSearches,
      addRecentSearch,
      removeRecentSearch,
      clearRecentSearches,
      recentlyViewed,
      addRecentlyViewed,
      settings,
      setThemeMode,
      setFontScale,
      isDark,
      colors,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
}
