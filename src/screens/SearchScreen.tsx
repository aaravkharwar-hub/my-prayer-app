import React from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Clock, X } from 'lucide-react-native';
import { SearchBar } from '@/components/SearchBar';
import { PrayerCard } from '@/components/PrayerCard';
import { useTheme } from '@/theme/useTheme';
import { useApp } from '@/store/AppContext';
import { useNav } from '@/navigation/useNav';
import { spacing, centeredContent } from '@/theme/colors';
import { searchPrayers } from '@/search/searchEngine';
import type { StackProps } from '@/navigation/types';

export function SearchScreen({ route }: StackProps<'Search'>) {
  const { colors, fs } = useTheme();
  const { recentSearches, addRecentSearch, removeRecentSearch, clearRecentSearches } = useApp();
  const nav = useNav();
  const insets = useSafeAreaInsets();

  const [query, setQuery] = React.useState(route.params?.initialQuery ?? '');

  const results = React.useMemo(
    () => (query.trim() ? searchPrayers(query, { limit: 50 }) : []),
    [query]
  );

  const openPrayer = (id: string) => {
    if (query.trim()) addRecentSearch(query);
    nav.navigate('Prayer', { id });
  };

  const runRecent = (q: string) => {
    setQuery(q);
    Keyboard.dismiss();
  };

  const showEmptyState = query.trim().length > 0 && results.length === 0;
  const showRecents = query.trim().length === 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.bg, paddingTop: insets.top + spacing.sm }]}>
      <View style={{ ...centeredContent, paddingHorizontal: spacing.lg, paddingBottom: spacing.sm }}>
        <SearchBar value={query} onChangeText={setQuery} autoFocus onSubmit={() => addRecentSearch(query)} />
      </View>

      {showRecents && (
        <View style={{ ...centeredContent, paddingHorizontal: spacing.lg }}>
          {recentSearches.length > 0 ? (
            <>
              <View style={styles.recentHead}>
                <Text style={{ color: colors.textMuted, fontSize: fs(13), fontWeight: '700' }}>
                  RECENT SEARCHES
                </Text>
                <Pressable onPress={clearRecentSearches} hitSlop={8}>
                  <Text style={{ color: colors.primary, fontSize: fs(13), fontWeight: '600' }}>Clear</Text>
                </Pressable>
              </View>
              {recentSearches.map((q) => (
                <View key={q} style={styles.recentRow}>
                  <Pressable
                    onPress={() => runRecent(q)}
                    style={styles.recentLabel}
                    accessibilityRole="button"
                    accessibilityLabel={`Search for ${q}`}
                  >
                    <Clock size={fs(16)} color={colors.textMuted} />
                    <Text style={{ color: colors.text, fontSize: fs(15), flex: 1 }}>{q}</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => removeRecentSearch(q)}
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel={`Remove ${q} from recent searches`}
                  >
                    <X size={fs(16)} color={colors.textMuted} />
                  </Pressable>
                </View>
              ))}
            </>
          ) : (
            <Text style={{ color: colors.textMuted, fontSize: fs(15), marginTop: spacing.lg }}>
              Try “exam”, “fear”, “new house”, “peace”, or a deity like “Hanuman”.
            </Text>
          )}
        </View>
      )}

      {showEmptyState && (
        <View style={styles.empty}>
          <Text style={{ color: colors.text, fontSize: fs(17), fontWeight: '700' }}>No matches</Text>
          <Text style={{ color: colors.textMuted, fontSize: fs(14), marginTop: spacing.xs, textAlign: 'center' }}>
            Try a simpler word — the search understands synonyms like “scared” → “fear”.
          </Text>
        </View>
      )}

      {!showRecents && !showEmptyState && (
        <View style={styles.listWrap}>
          <FlashList
            data={results}
            keyExtractor={(h) => h.prayer.id}
            estimatedItemSize={140}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl }}
            renderItem={({ item }) => (
              <PrayerCard prayer={item.prayer} onPress={() => openPrayer(item.prayer.id)} />
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listWrap: { ...centeredContent, flex: 1 },
  recentHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  recentLabel: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: 4 },
});
