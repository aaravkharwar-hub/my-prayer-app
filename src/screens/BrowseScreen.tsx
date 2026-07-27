import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Chip } from '@/components/Chip';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useTheme } from '@/theme/useTheme';
import { useNav } from '@/navigation/useNav';
import { spacing, centeredContent } from '@/theme/colors';
import { BROWSE_SECTIONS } from '@/data/taxonomy';

export function BrowseScreen() {
  const { colors, fs } = useTheme();
  const nav = useNav();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{
        ...centeredContent,
        padding: spacing.lg,
        paddingTop: insets.top + spacing.lg,
        paddingBottom: spacing.xxl,
      }}
    >
      <ScreenHeader title="Browse" />

      {BROWSE_SECTIONS.map((section) => (
        <View key={section.title}>
          <Text style={{ color: colors.textMuted, fontSize: fs(13), fontWeight: '800', letterSpacing: 0.5, marginTop: spacing.xl, marginBottom: spacing.md }}>
            {section.title.toUpperCase()}
          </Text>
          <View style={styles.wrap}>
            {section.values.map((value) => (
              <Chip
                key={value}
                label={capitalize(value)}
                onPress={() => nav.navigate('Browse', { type: section.type, value })}
              />
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
});
