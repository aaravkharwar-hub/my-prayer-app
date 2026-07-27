import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { PrayerCard } from '@/components/PrayerCard';
import { useTheme } from '@/theme/useTheme';
import { useNav } from '@/navigation/useNav';
import { spacing, centeredContent } from '@/theme/colors';
import { filterPrayers, SearchOptions } from '@/search/searchEngine';
import type { Prayer } from '@/types/prayer';
import type { StackProps } from '@/navigation/types';

export function BrowseListScreen({ route }: StackProps<'Browse'>) {
  const { colors, fs } = useTheme();
  const nav = useNav();
  const { type, value } = route.params;

  const opts: SearchOptions = React.useMemo(() => {
    switch (type) {
      case 'category':
        return { category: value };
      case 'deity':
        return { deity: value };
      case 'language':
        return { language: value };
      case 'difficulty':
        return { difficulty: value as Prayer['difficulty'] };
    }
  }, [type, value]);

  const prayers = React.useMemo(() => filterPrayers(opts), [opts]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {prayers.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ color: colors.textMuted, fontSize: fs(15), textAlign: 'center' }}>
            No prayers here yet. As the library grows, this section will fill in.
          </Text>
        </View>
      ) : (
        <View style={styles.listWrap}>
          <FlashList
            data={prayers}
            keyExtractor={(p) => p.id}
            estimatedItemSize={140}
            contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxl }}
            renderItem={({ item }) => (
              <PrayerCard prayer={item} onPress={() => nav.navigate('Prayer', { id: item.id })} />
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  listWrap: { ...centeredContent, flex: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
});
