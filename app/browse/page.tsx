import type { Metadata } from 'next';
import { ChipLink } from '@/components/Chip';
import { BROWSE_SECTIONS } from '@/lib/taxonomy';
import { capitalize } from '@/lib/dailyPrayer';

export const metadata: Metadata = { title: 'Browse' };

export default function BrowsePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-10">
      <h1 className="font-serif text-3xl font-medium text-ink">Browse</h1>

      {BROWSE_SECTIONS.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted">
            {section.title}
          </h2>
          <div className="flex flex-wrap gap-2">
            {section.values.map((value) => (
              <ChipLink
                key={value}
                href={`/browse/${section.type}/${encodeURIComponent(value)}`}
                label={capitalize(value)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
