import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Sparkles, ChevronRight } from 'lucide-react-native';
import { SearchBar } from '@/components/SearchBar';
import { Chip } from '@/components/Chip';
import { PrayerCard } from '@/components/PrayerCard';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useTheme } from '@/theme/useTheme';
import { useApp } from '@/store/AppContext';
import { useNav } from '@/navigation/useNav';
import { spacing, radius, centeredContent, fonts } from '@/theme/colors';
import { QUICK_CHIPS } from '@/data/taxonomy';
import { prayerOfTheDay } from '@/utils/dailyPrayer';
import { getPrayerById } from '@/data';

export function HomeScreen() {
  const { colors, fs } = useTheme();
  const { recentlyViewed } = useApp();
  const nav = useNav();
  const insets = useSafeAreaInsets();
  const daily = prayerOfTheDay();
  const [query, setQuery] = React.useState('');

  const goSearch = (initialQuery?: string) =>
    nav.navigate('Search', initialQuery ? { initialQuery } : undefined);
  const openPrayer = (id: string) => nav.navigate('Prayer', { id });

  const recentPrayers = recentlyViewed
    .map(getPrayerById)
    .filter((p): p is NonNullable<typeof p> => !!p)
    .slice(0, 5);

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{
        ...centeredContent,
        padding: spacing.lg,
        paddingTop: insets.top + spacing.md,
        paddingBottom: spacing.xxl,
      }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.topBar}>
        <ThemeToggle />
      </View>

      <View style={styles.hero}>
        <Text style={{ color: colors.accent, fontSize: fs(18), fontFamily: fonts.serif, marginBottom: spacing.sm }}>
          श्रुति
        </Text>
        <Text
          style={{
            color: colors.text,
            fontFamily: fonts.serif,
            fontSize: fs(40),
            fontWeight: '600',
            letterSpacing: -0.5,
          }}
        >
          Shruti
        </Text>
        <Text
          style={{
            color: colors.textMuted,
            fontFamily: fonts.serif,
            fontSize: fs(17),
            fontStyle: 'italic',
            marginTop: spacing.sm,
            textAlign: 'center',
          }}
        >
          Sacred prayers, with meaning and source.
        </Text>
      </View>

      <Pressable onPress={() => goSearch()}>
        <View pointerEvents="none">
          <SearchBar value={query} onChangeText={setQuery} />
        </View>
      </Pressable>

      <View style={styles.chipsWrap}>
        {QUICK_CHIPS.map((c) => (
          <Chip key={c.query} label={c.label} onPress={() => goSearch(c.query)} />
        ))}
      </View>

      {daily && (
        <>
          <SectionTitle title="Prayer of the Day" />
          <Pressable
            onPress={() => openPrayer(daily.id)}
            style={[styles.daily, { backgroundColor: colors.primarySoft, borderColor: colors.border }]}
          >
            <View style={styles.dailyHead}>
              <View style={styles.dailyHeadLeft}>
                <Sparkles size={fs(18)} color={colors.primary} />
                <Text style={{ color: colors.primary, fontSize: fs(12), fontWeight: '700' }}>
                  {daily.deity.toUpperCase()}
                </Text>
              </View>
              <ChevronRight size={fs(20)} color={colors.primary} />
            </View>
            <Text style={{ color: colors.text, fontFamily: fonts.serif, fontSize: fs(21), fontWeight: '600', marginTop: spacing.xs }}>
              {daily.title}
            </Text>
            <Text style={{ color: colors.textMuted, fontSize: fs(14), marginTop: spacing.xs }} numberOfLines={2}>
              {daily.benefits}
            </Text>
          </Pressable>
        </>
      )}

      {recentPrayers.length > 0 && (
        <>
          <SectionTitle title="Recently Viewed" />
          {recentPrayers.map((p) => (
            <PrayerCard key={p.id} prayer={p} compact onPress={() => openPrayer(p.id)} />
          ))}
        </>
      )}
    </ScrollView>
  );
}

function SectionTitle({ title }: { title: string }) {
  const { colors, fs } = useTheme();
  return (
    <Text
      style={{
        color: colors.text,
        fontFamily: fonts.serif,
        fontSize: fs(20),
        fontWeight: '600',
        marginTop: spacing.xl,
        marginBottom: spacing.md,
      }}
    >
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', justifyContent: 'flex-end' },
  hero: { alignItems: 'center', marginTop: spacing.md, marginBottom: spacing.xl },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  daily: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
  },
  dailyHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dailyHeadLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
