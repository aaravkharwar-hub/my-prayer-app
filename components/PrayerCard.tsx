import Link from 'next/link';
import { Clock } from 'lucide-react';
import type { Prayer } from '@/lib/types';
import { formatDuration } from '@/lib/dailyPrayer';
import { FavoriteButton } from './FavoriteButton';

/**
 * Prayer summary card. A whole-card link to the prayer, with a favorite toggle
 * and metadata. `compact` hides the benefits blurb (used in dense lists).
 */
export function PrayerCard({ prayer, compact = false }: { prayer: Prayer; compact?: boolean }) {
  return (
    <Link
      href={`/prayer/${prayer.id}`}
      className="group block rounded-2xl border border-line bg-surface p-5 shadow-card transition-colors duration-200 hover:border-accent/40"
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">{prayer.deity}</p>
          <h3 className="mt-1 line-clamp-2 font-serif text-lg font-medium text-ink">{prayer.title}</h3>
        </div>
        <FavoriteButton id={prayer.id} size={22} className="shrink-0" />
      </div>

      {!compact && (
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{prayer.benefits}</p>
      )}

      <div className="mt-4 flex items-center justify-between">
        <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium text-muted">
          {prayer.category}
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-muted">
          <Clock className="h-3.5 w-3.5" />
          {formatDuration(prayer.duration)}
        </span>
      </div>
    </Link>
  );
}
