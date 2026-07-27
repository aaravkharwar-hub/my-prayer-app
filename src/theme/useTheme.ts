import { useApp } from '@/store/AppContext';
import { Palette } from './colors';

/**
 * Convenience hook for screens/components: current palette, dark flag, and a
 * font-scaling function `fs()` that respects the user's accessibility setting.
 */
export function useTheme(): {
  colors: Palette;
  isDark: boolean;
  fs: (size: number) => number;
} {
  const { colors, isDark, settings } = useApp();
  const fs = (size: number) => Math.round(size * settings.fontScale);
  return { colors, isDark, fs };
}
