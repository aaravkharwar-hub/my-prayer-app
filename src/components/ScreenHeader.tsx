import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/theme/useTheme';
import { spacing, fonts } from '@/theme/colors';
import { ThemeToggle } from './ThemeToggle';

interface ScreenHeaderProps {
  title: string;
  /** Small muted line above the title, e.g. "Namaste 🙏". */
  eyebrow?: string;
  /** Right-hand action. Defaults to the light/dark toggle. Pass null to hide. */
  action?: React.ReactNode;
}

/**
 * Consistent page header used across the main screens: an optional eyebrow, a
 * large title, and a right-aligned action (the theme toggle by default).
 */
export function ScreenHeader({ title, eyebrow, action }: ScreenHeaderProps) {
  const { colors, fs } = useTheme();
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        {eyebrow ? (
          <Text style={{ color: colors.accent, fontSize: fs(14), letterSpacing: 0.3, marginBottom: 2 }}>
            {eyebrow}
          </Text>
        ) : null}
        <Text
          style={{
            color: colors.text,
            fontFamily: fonts.serif,
            fontSize: fs(30),
            fontWeight: '600',
            letterSpacing: -0.5,
          }}
        >
          {title}
        </Text>
      </View>
      {action === undefined ? <ThemeToggle /> : action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
});
