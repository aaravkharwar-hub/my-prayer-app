import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import { PrayerCard } from '@/components/PrayerCard';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useTheme } from '@/theme/useTheme';
import { useApp } from '@/store/AppContext';
import { useNav } from '@/navigation/useNav';
import { spacing, centeredContent } from '@/theme/colors';
import { getPrayerById } from '@/data';

export function FavoritesScreen() {
  const { colors, fs } = useTheme();
  const { favorites } = useApp();
  const nav = useNav();
  const insets = useSafeAreaInsets();

  const prayers = favorites
    .map(getPrayerById)
    .filter((p): p is NonNullable<typeof p> => !!p);

  return (
    <View style={[styles.container, { backgroundColor: colors.bg, paddingTop: insets.top + spacing.lg }]}>
      <View style={styles.headerWrap}>
        <ScreenHeader title="Favorites" />
      </View>
      {prayers.length === 0 ? (
        <View style={styles.empty}>
          <Heart size={fs(40)} color={colors.textMuted} />
          <Text style={{ color: colors.text, fontSize: fs(17), fontWeight: '700', marginTop: spacing.md }}>
            No favorites yet
          </Text>
          <Text style={{ color: colors.textMuted, fontSize: fs(14), textAlign: 'center', marginTop: spacing.xs }}>
            Tap the heart on any prayer to save it here for offline access.
          </Text>
        </View>
      ) : (
        <View style={styles.listWrap}>
          <FlashList
            data={prayers}
            keyExtractor={(p) => p.id}
            estimatedItemSize={140}
            contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl }}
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
  container: { flex: 1 },
  headerWrap: { ...centeredContent, paddingHorizontal: spacing.lg },
  listWrap: { ...centeredContent, flex: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
});
