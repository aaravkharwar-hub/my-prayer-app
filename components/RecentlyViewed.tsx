'use client';

import { useApp } from '@/lib/store';
import { getPrayerById } from '@/lib/data';
import { PrayerCard } from './PrayerCard';

/** Home-page section listing the last few prayers the user opened. */
export function RecentlyViewed() {
  const { recentlyViewed, ready } = useApp();
  if (!ready) return null;

  const prayers = recentlyViewed
    .map(getPrayerById)
    .filter((p): p is NonNullable<typeof p> => !!p)
    .slice(0, 5);

  if (prayers.length === 0) return null;

  return (
    <section className="mt-14">
      <h2 className="mb-4 font-serif text-2xl text-ink">Recently Viewed</h2>
      <div className="grid gap-3">
        {prayers.map((p) => (
          <PrayerCard key={p.id} prayer={p} compact />
        ))}
      </div>
    </section>
  );
}
