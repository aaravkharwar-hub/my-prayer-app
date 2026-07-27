'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { PrayerCard } from './PrayerCard';
import { useApp } from '@/lib/store';
import { getPrayerById } from '@/lib/data';

export function FavoritesList() {
  const { favorites, ready } = useApp();

  const prayers = favorites
    .map(getPrayerById)
    .filter((p): p is NonNullable<typeof p> => !!p);

  if (!ready) {
    return <p className="mt-10 text-muted">Loading…</p>;
  }

  if (prayers.length === 0) {
    return (
      <div className="mt-16 flex flex-col items-center text-center">
        <Heart className="h-10 w-10 text-muted" />
        <p className="mt-3 text-lg font-semibold text-ink">No favorites yet</p>
        <p className="mt-1 max-w-sm text-sm text-muted">
          Tap the heart on any prayer to save it here for offline access.
        </p>
        <Link
          href="/browse"
          className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-transform duration-200 ease-calm hover:-translate-y-0.5"
        >
          Browse prayers
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-3">
      {prayers.map((p) => (
        <PrayerCard key={p.id} prayer={p} />
      ))}
    </div>
  );
}
