'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface Settings {
  themeMode: ThemeMode;
  /** Multiplier applied to the root font size (accessibility). */
  fontScale: number;
}

const DEFAULT_SETTINGS: Settings = { themeMode: 'system', fontScale: 1 };
const MAX_RECENT_SEARCHES = 12;
const MAX_RECENTLY_VIEWED = 20;

export const KEYS = {
  favorites: 'shruti:favorites:v1',
  recentSearches: 'shruti:recentSearches:v1',
  recentlyViewed: 'shruti:recentlyViewed:v1',
  settings: 'shruti:settings:v1',
} as const;

function load<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* quota or privacy mode — ignore */
  }
}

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
  toggleTheme: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [systemDark, setSystemDark] = useState(false);

  // Hydrate from localStorage once on mount.
  useEffect(() => {
    setFavorites(load<string[]>(KEYS.favorites, []));
    setRecentSearches(load<string[]>(KEYS.recentSearches, []));
    setRecentlyViewed(load<string[]>(KEYS.recentlyViewed, []));
    setSettings({ ...DEFAULT_SETTINGS, ...load<Partial<Settings>>(KEYS.settings, {}) });
    setReady(true);
  }, []);

  // Track the OS colour scheme for `themeMode: 'system'`.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemDark(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isDark =
    settings.themeMode === 'system' ? systemDark : settings.themeMode === 'dark';

  // Reflect theme + font scale onto <html> so CSS variables + rem sizing apply.
  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.style.fontSize = `${16 * settings.fontScale}px`;
  }, [ready, isDark, settings.fontScale]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev];
      save(KEYS.favorites, next);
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
      save(KEYS.recentSearches, next);
      return next;
    });
  }, []);

  const removeRecentSearch = useCallback((q: string) => {
    setRecentSearches((prev) => {
      const next = prev.filter((x) => x.toLowerCase() !== q.toLowerCase());
      save(KEYS.recentSearches, next);
      return next;
    });
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    save(KEYS.recentSearches, []);
  }, []);

  const addRecentlyViewed = useCallback((id: string) => {
    setRecentlyViewed((prev) => {
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, MAX_RECENTLY_VIEWED);
      save(KEYS.recentlyViewed, next);
      return next;
    });
  }, []);

  const persistSettings = useCallback((next: Settings) => {
    setSettings(next);
    save(KEYS.settings, next);
  }, []);

  const setThemeMode = useCallback(
    (themeMode: ThemeMode) => persistSettings({ ...settings, themeMode }),
    [persistSettings, settings]
  );
  const setFontScale = useCallback(
    (fontScale: number) => persistSettings({ ...settings, fontScale }),
    [persistSettings, settings]
  );
  const toggleTheme = useCallback(
    () => persistSettings({ ...settings, themeMode: isDark ? 'light' : 'dark' }),
    [persistSettings, settings, isDark]
  );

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
      toggleTheme,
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
      toggleTheme,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
}
