import { Platform } from 'react-native';

export interface Palette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textMuted: string;
  primary: string;
  primarySoft: string;
  onPrimary: string;
  accent: string;
  danger: string;
  shadow: string;
}

// "Paper & ink" editorial palette: warm off-white paper, near-black ink, and a
// single muted-gold accent. Calm, literary, tuned for long-form reading.
export const lightPalette: Palette = {
  bg: '#FAF8F3', // paper
  surface: '#FFFEFA',
  surfaceAlt: '#F4F0E7',
  border: '#E8E3D8', // line
  text: '#222222', // ink
  textMuted: '#5A5852',
  primary: '#B08D57', // gold accent
  primarySoft: '#F1E9DA',
  onPrimary: '#2A2620',
  accent: '#9A7B49',
  danger: '#A34A2E',
  shadow: 'rgba(34,34,34,0.08)',
};

export const darkPalette: Palette = {
  bg: '#151517', // paper
  surface: '#1C1C1F',
  surfaceAlt: '#232327',
  border: '#2E2E32', // line
  text: '#E8E6E0', // ink
  textMuted: '#A8A49C',
  primary: '#C6A574', // gold accent
  primarySoft: '#2A2417',
  onPrimary: '#17130D',
  accent: '#D8BE93',
  danger: '#D08A6E',
  shadow: 'rgba(0,0,0,0.5)',
};

/**
 * Font stacks echoing the editorial source design: Inter for UI/body, a serif
 * for titles and scripture. On web we pass full CSS stacks; native falls back
 * to its built-in serif/system faces.
 */
export const fonts = {
  sans: Platform.select({
    web: "Inter, system-ui, -apple-system, sans-serif",
    default: undefined, // RN default system font
  }),
  serif: Platform.select({
    web: "Georgia, 'Times New Roman', serif",
    ios: 'Georgia',
    android: 'serif',
    default: 'serif',
  }),
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  pill: 999,
} as const;

export const layout = {
  /** Max content width; keeps the app readable and centered on wide screens. */
  maxWidth: 640,
} as const;

/** Spread into a scroll/list contentContainerStyle to center content on web. */
export const centeredContent = {
  width: '100%',
  maxWidth: layout.maxWidth,
  alignSelf: 'center',
} as const;
