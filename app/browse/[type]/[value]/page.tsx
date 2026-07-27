import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PrayerCard } from '@/components/PrayerCard';
import { BROWSE_SECTIONS } from '@/lib/taxonomy';
import { filterPrayers, type SearchOptions } from '@/lib/search';
import { capitalize } from '@/lib/dailyPrayer';
import type { FilterType, Difficulty } from '@/lib/types';

type Params = { type: string; value: string };

const VALID_TYPES: FilterType[] = ['category', 'deity', 'language', 'difficulty'];

function optsFor(type: FilterType, value: string): SearchOptions {
  switch (type) {
    case 'category':
      return { category: value };
    case 'deity':
      return { deity: value };
    case 'language':
      return { language: value };
    case 'difficulty':
      return { difficulty: value as Difficulty };
  }
}

export function generateStaticParams(): Params[] {
  return BROWSE_SECTIONS.flatMap((s) => s.values.map((value) => ({ type: s.type, value })));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  return { title: capitalize(decodeURIComponent(params.value)) };
}

export default function BrowseListPage({ params }: { params: Params }) {
  const type = params.type as FilterType;
  if (!VALID_TYPES.includes(type)) notFound();

  const value = decodeURIComponent(params.value);
  const prayers = filterPrayers(optsFor(type, value));

  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">{type}</p>
      <h1 className="mt-1 font-serif text-3xl font-medium text-ink">{capitalize(value)}</h1>
      <p className="mt-1 text-sm text-muted">
        {prayers.length} {prayers.length === 1 ? 'prayer' : 'prayers'}
      </p>

      {prayers.length === 0 ? (
        <p className="mt-16 text-center text-[15px] text-muted">
          No prayers here yet. As the library grows, this section will fill in.
        </p>
      ) : (
        <div className="mt-8 grid gap-3">
          {prayers.map((p) => (
            <PrayerCard key={p.id} prayer={p} />
          ))}
        </div>
      )}
    </div>
  );
}
