'use client';

import { useState } from 'react';
import { Heart, Share2, Copy, Check, Type, Moon, Sun } from 'lucide-react';
import { useApp } from '@/lib/store';
import type { Prayer } from '@/lib/types';

const FONT_SCALES = [0.9, 1, 1.15, 1.3];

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

export function PrayerActions({ prayer }: { prayer: Prayer }) {
  const { isFavorite, toggleFavorite, settings, setFontScale, isDark, toggleTheme } = useApp();
  const [copied, setCopied] = useState(false);
  const fav = isFavorite(prayer.id);
  const shareText = buildShareText(prayer);

  const flashCopied = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      flashCopied();
    } catch {
      /* clipboard blocked — ignore */
    }
  };

  const onShare = async () => {
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({ title: prayer.title, text: shareText });
        return;
      } catch {
        return; // user cancelled
      }
    }
    onCopy();
  };

  const bumpFont = () => {
    const idx = FONT_SCALES.findIndex((s) => Math.abs(s - settings.fontScale) < 0.01);
    setFontScale(FONT_SCALES[(idx + 1) % FONT_SCALES.length]);
  };

  return (
    <div className="mt-6 flex gap-2">
      <ActionButton
        active={fav}
        onClick={() => toggleFavorite(prayer.id)}
        icon={<Heart className={`h-5 w-5 ${fav ? 'fill-current' : ''}`} />}
        label={fav ? 'Saved' : 'Save'}
      />
      <ActionButton onClick={onShare} icon={<Share2 className="h-5 w-5" />} label="Share" />
      <ActionButton
        onClick={onCopy}
        icon={copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
        label={copied ? 'Copied' : 'Copy'}
      />
      <ActionButton onClick={bumpFont} icon={<Type className="h-5 w-5" />} label="Font" />
      <ActionButton
        onClick={toggleTheme}
        icon={isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        label={isDark ? 'Light' : 'Dark'}
      />
    </div>
  );
}

function ActionButton({
  icon,
  label,
  onClick,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={`flex flex-1 flex-col items-center gap-1 rounded-xl border py-3 text-[11px] font-medium transition-colors duration-200 ${
        active
          ? 'border-accent bg-accent text-paper'
          : 'border-line bg-surface text-ink hover:bg-ink/5'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
