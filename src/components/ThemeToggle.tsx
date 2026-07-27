import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Moon, Sun } from 'lucide-react-native';
import { useApp } from '@/store/AppContext';
import { useTheme } from '@/theme/useTheme';
import { radius } from '@/theme/colors';

/**
 * Round icon button that flips between light and dark. Tapping always sets an
 * explicit mode (never leaves it on "system"), so the choice is predictable.
 */
export function ThemeToggle() {
  const { colors, fs } = useTheme();
  const { isDark, setThemeMode } = useApp();

  return (
    <Pressable
      onPress={() => setThemeMode(isDark ? 'light' : 'dark')}
      accessibilityRole="button"
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      hitSlop={8}
      style={({ pressed }) => [
        styles.btn,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      {isDark ? (
        <Sun size={fs(20)} color={colors.accent} />
      ) : (
        <Moon size={fs(20)} color={colors.primary} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
