'use client';

import { ChipButton } from './Chip';
import { useApp, type ThemeMode } from '@/lib/store';
import { PRAYERS } from '@/lib/data';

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

export function SettingsPanel() {
  const { settings, setThemeMode, setFontScale, ready } = useApp();

  return (
    <>
      <Label>Appearance</Label>
      <div className="flex flex-wrap gap-2">
        {THEME_OPTIONS.map((o) => (
          <ChipButton
            key={o.value}
            label={o.label}
            selected={ready && settings.themeMode === o.value}
            onClick={() => setThemeMode(o.value)}
          />
        ))}
      </div>

      <Label>Text size</Label>
      <div className="flex flex-wrap gap-2">
        {FONT_OPTIONS.map((o) => (
          <ChipButton
            key={o.value}
            label={o.label}
            selected={ready && Math.abs(settings.fontScale - o.value) < 0.01}
            onClick={() => setFontScale(o.value)}
          />
        ))}
      </div>

      <Label>About</Label>
      <p className="text-sm leading-relaxed text-muted">
        Shruti is a fully offline library of {PRAYERS.length} authentic Hindu prayers, each with
        source citations. Search runs entirely in your browser — no internet, no accounts, no
        tracking. Every prayer is drawn from traditional scriptures; none are machine-generated.
      </p>
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 mt-10 text-xs font-semibold uppercase tracking-wide text-muted">
      {children}
    </h2>
  );
}
