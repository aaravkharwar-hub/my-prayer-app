import React from 'react';
import { Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Heart, Share2, Copy, Check, Type, Moon, Sun } from 'lucide-react-native';
import { PrayerCard } from '@/components/PrayerCard';
import { useTheme } from '@/theme/useTheme';
import { useApp } from '@/store/AppContext';
import { useNav } from '@/navigation/useNav';
import { spacing, radius, centeredContent, fonts } from '@/theme/colors';
import { getPrayerById } from '@/data';
import { relatedPrayers } from '@/search/searchEngine';
import { formatDuration } from '@/utils/dailyPrayer';
import type { Prayer } from '@/types/prayer';
import type { StackProps } from '@/navigation/types';

export function PrayerScreen({ route }: StackProps<'Prayer'>) {
  const { colors, fs } = useTheme();
  const { isFavorite, toggleFavorite, addRecentlyViewed, settings, setFontScale, isDark, setThemeMode } =
    useApp();
  const nav = useNav();
  const [copied, setCopied] = React.useState(false);

  const prayer = getPrayerById(route.params.id);

  React.useEffect(() => {
    if (prayer) addRecentlyViewed(prayer.id);
  }, [prayer, addRecentlyViewed]);

  if (!prayer) {
    return (
      <View style={[styles.center, { backgroundColor: colors.bg }]}>
        <Text style={{ color: colors.text, fontSize: fs(16) }}>Prayer not found.</Text>
      </View>
    );
  }

  const fav = isFavorite(prayer.id);
  const related = relatedPrayers(prayer);

  const shareText = buildShareText(prayer);

  const flashCopied = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const onShare = async () => {
    // React Native's Share isn't implemented on web — use the Web Share API
    // where available, otherwise fall back to copying to the clipboard.
    if (Platform.OS === 'web') {
      const nav: any = typeof navigator !== 'undefined' ? navigator : undefined;
      try {
        if (nav?.share) {
          await nav.share({ title: prayer.title, text: shareText });
          return;
        }
      } catch {
        // user cancelled or share failed — fall through to copy
      }
      await Clipboard.setStringAsync(shareText);
      flashCopied();
      return;
    }
    try {
      await Share.share({ message: shareText });
    } catch {
      // no-op: user dismissed the share sheet
    }
  };

  const onCopy = async () => {
    await Clipboard.setStringAsync(shareText);
    flashCopied();
  };

  const bumpFont = () => {
    const scales = [0.9, 1, 1.15, 1.3];
    const idx = scales.findIndex((s) => Math.abs(s - settings.fontScale) < 0.01);
    setFontScale(scales[(idx + 1) % scales.length]);
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ ...centeredContent, padding: spacing.lg, paddingBottom: spacing.xxl }}
    >
      {/* Header */}
      <Text style={{ color: colors.primary, fontSize: fs(13), fontWeight: '800' }}>
        {prayer.deity.toUpperCase()}
      </Text>
      <Text style={{ color: colors.text, fontFamily: fonts.serif, fontSize: fs(28), fontWeight: '600', letterSpacing: -0.3, marginTop: 4 }}>
        {prayer.title}
      </Text>
      <View style={styles.metaRow}>
        <Badge text={prayer.category} />
        <Badge text={prayer.original_language} />
        <Badge text={formatDuration(prayer.duration)} />
      </View>

      {/* Action bar */}
      <View style={styles.actions}>
        <ActionButton
          icon={<Heart size={fs(20)} color={fav ? colors.onPrimary : colors.text} fill={fav ? colors.onPrimary : 'transparent'} />}
          label={fav ? 'Saved' : 'Save'}
          active={fav}
          onPress={() => toggleFavorite(prayer.id)}
        />
        <ActionButton icon={<Share2 size={fs(20)} color={colors.text} />} label="Share" onPress={onShare} />
        <ActionButton
          icon={copied ? <Check size={fs(20)} color={colors.text} /> : <Copy size={fs(20)} color={colors.text} />}
          label={copied ? 'Copied' : 'Copy'}
          onPress={onCopy}
        />
        <ActionButton icon={<Type size={fs(20)} color={colors.text} />} label="Font" onPress={bumpFont} />
        <ActionButton
          icon={isDark ? <Sun size={fs(20)} color={colors.text} /> : <Moon size={fs(20)} color={colors.text} />}
          label={isDark ? 'Light' : 'Dark'}
          onPress={() => setThemeMode(isDark ? 'light' : 'dark')}
        />
      </View>

      {/* Original script */}
      <Card>
        <Text style={{ color: colors.text, fontSize: fs(23), lineHeight: fs(38), fontWeight: '500', textAlign: 'center' }}>
          {prayer.original_text}
        </Text>
      </Card>

      <Section title="Transliteration">
        <Text style={{ color: colors.text, fontSize: fs(16), lineHeight: fs(26), fontStyle: 'italic' }}>
          {prayer.transliteration}
        </Text>
      </Section>

      <Section title="Translation">
        <Text style={{ color: colors.text, fontSize: fs(16), lineHeight: fs(26) }}>
          {prayer.english_translation}
        </Text>
      </Section>

      <Section title="Meaning">
        <Body>{prayer.meaning}</Body>
      </Section>

      <Section title="Benefits">
        <Body>{prayer.benefits}</Body>
      </Section>

      <Section title="When to Recite">
        <Body>{prayer.when_to_recite}</Body>
      </Section>

      <Section title="Source">
        <Body>
          {prayer.source_book}
          {prayer.chapter ? `, ${prayer.chapter}` : ''}
          {prayer.verse ? ` (${prayer.verse})` : ''}
          {prayer.source ? ` — ${prayer.source}` : ''}
        </Body>
      </Section>

      {related.length > 0 && (
        <>
          <Text style={{ color: colors.text, fontFamily: fonts.serif, fontSize: fs(20), fontWeight: '600', marginTop: spacing.xl, marginBottom: spacing.md }}>
            Related Prayers
          </Text>
          {related.map((p) => (
            <PrayerCard key={p.id} prayer={p} compact onPress={() => nav.push('Prayer', { id: p.id })} />
          ))}
        </>
      )}
    </ScrollView>
  );
}

function buildShareText(p: Prayer): string {
  return [
    p.title,
    '',
    p.original_text,
    '',
    p.transliteration,
    '',
    p.english_translation,
    '',
    `Source: ${p.source_book}${p.verse ? ` (${p.verse})` : ''}`,
    '',
    'via Shruti',
  ].join('\n');
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const { colors, fs } = useTheme();
  return (
    <View style={{ marginTop: spacing.xl }}>
      <Text style={{ color: colors.textMuted, fontSize: fs(13), fontWeight: '800', letterSpacing: 0.5, marginBottom: spacing.sm }}>
        {title.toUpperCase()}
      </Text>
      {children}
    </View>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  const { colors, fs } = useTheme();
  return <Text style={{ color: colors.text, fontSize: fs(16), lineHeight: fs(26) }}>{children}</Text>;
}

function Card({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: radius.lg,
        padding: spacing.lg,
        marginTop: spacing.xl,
      }}
    >
      {children}
    </View>
  );
}

function Badge({ text }: { text: string }) {
  const { colors, fs } = useTheme();
  return (
    <View style={[styles.badge, { backgroundColor: colors.surfaceAlt }]}>
      <Text style={{ color: colors.textMuted, fontSize: fs(12), fontWeight: '600' }}>{text}</Text>
    </View>
  );
}

function ActionButton({
  icon,
  label,
  onPress,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  active?: boolean;
}) {
  const { colors, fs } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.action,
        {
          backgroundColor: active ? colors.primary : colors.surface,
          borderColor: active ? colors.primary : colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      {icon}
      <Text style={{ color: active ? colors.onPrimary : colors.text, fontSize: fs(11), fontWeight: '600', marginTop: 2 }}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md },
  badge: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.pill },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg },
  action: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
  },
});
