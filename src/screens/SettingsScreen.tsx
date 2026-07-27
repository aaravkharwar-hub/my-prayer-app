import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Chip } from '@/components/Chip';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useTheme } from '@/theme/useTheme';
import { useApp, ThemeMode } from '@/store/AppContext';
import { spacing, centeredContent } from '@/theme/colors';
import { PRAYERS } from '@/data';

const THEME_OPTIONS: { label: string; value: ThemeMode }[] = [
  { label: 'System', value: 'system' },
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
];

const FONT_OPTIONS: { label: string; value: number }[] = [
  { label: 'Small', value: 0.9 },
  { label: 'Default', value: 1 },
  { label: 'Large', value: 1.15 },
  { label: 'Larger', value: 1.3 },
];

export function SettingsScreen() {
  const { colors, fs } = useTheme();
  const { settings, setThemeMode, setFontScale } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ ...centeredContent, padding: spacing.lg, paddingTop: insets.top + spacing.lg, paddingBottom: spacing.xxl }}
    >
      <ScreenHeader title="Settings" action={null} />

      <Label>APPEARANCE</Label>
      <View style={styles.row}>
        {THEME_OPTIONS.map((o) => (
          <Chip
            key={o.value}
            label={o.label}
            selected={settings.themeMode === o.value}
            onPress={() => setThemeMode(o.value)}
          />
        ))}
      </View>

      <Label>TEXT SIZE</Label>
      <View style={styles.row}>
        {FONT_OPTIONS.map((o) => (
          <Chip
            key={o.value}
            label={o.label}
            selected={Math.abs(settings.fontScale - o.value) < 0.01}
            onPress={() => setFontScale(o.value)}
          />
        ))}
      </View>

      <Label>ABOUT</Label>
      <Text style={{ color: colors.textMuted, fontSize: fs(14), lineHeight: fs(22) }}>
        Shruti is a fully offline library of {PRAYERS.length} authentic Hindu prayers, each with
        source citations. Search runs entirely on your device — no internet, no accounts, no
        tracking. Every prayer is drawn from traditional scriptures; none are machine-generated.
      </Text>
    </ScrollView>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  const { colors, fs } = useTheme();
  return (
    <Text
      style={{
        color: colors.textMuted,
        fontSize: fs(13),
        fontWeight: '800',
        letterSpacing: 0.5,
        marginTop: spacing.xl,
        marginBottom: spacing.md,
      }}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap' },
});
