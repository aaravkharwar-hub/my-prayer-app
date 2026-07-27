import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PrayerActions } from '@/components/PrayerActions';
import { RecentlyViewedTracker } from '@/components/RecentlyViewedTracker';
import { PrayerCard } from '@/components/PrayerCard';
import { PRAYERS, getPrayerById } from '@/lib/data';
import { relatedPrayers } from '@/lib/search';
import { formatDuration } from '@/lib/dailyPrayer';

type Params = { id: string };

export function generateStaticParams(): Params[] {
  return PRAYERS.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const prayer = getPrayerById(params.id);
  if (!prayer) return { title: 'Prayer not found' };
  return {
    title: prayer.title,
    description: `${prayer.title} — ${prayer.benefits}`,
  };
}

export default function PrayerPage({ params }: { params: Params }) {
  const prayer = getPrayerById(params.id);
  if (!prayer) notFound();

  const related = relatedPrayers(prayer);

  return (
    <article className="mx-auto max-w-reading px-5 pb-16 pt-10">
      <RecentlyViewedTracker id={prayer.id} />

      <p className="text-xs font-semibold uppercase tracking-wide text-accent">{prayer.deity}</p>
      <h1 className="mt-1 font-serif text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
        {prayer.title}
      </h1>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge>{prayer.category}</Badge>
        <Badge>{prayer.original_language}</Badge>
        <Badge>{formatDuration(prayer.duration)}</Badge>
      </div>

      <PrayerActions prayer={prayer} />

      {/* Scripture */}
      <div className="mt-8 rounded-2xl border border-line bg-surface p-6 shadow-card">
        <p className="whitespace-pre-line text-center font-devanagari text-[1.4rem] leading-[1.7] text-ink">
          {prayer.original_text}
        </p>
      </div>

      <Section title="Transliteration">
        <p className="whitespace-pre-line font-serif italic leading-relaxed text-ink">
          {prayer.transliteration}
        </p>
      </Section>

      <Section title="Translation">
        <p className="whitespace-pre-line leading-relaxed text-ink">{prayer.english_translation}</p>
      </Section>

      <Section title="Meaning">
        <p className="leading-relaxed text-ink">{prayer.meaning}</p>
      </Section>

      <Section title="Benefits">
        <p className="leading-relaxed text-ink">{prayer.benefits}</p>
      </Section>

      <Section title="When to Recite">
        <p className="leading-relaxed text-ink">{prayer.when_to_recite}</p>
      </Section>

      <Section title="Source">
        <p className="leading-relaxed text-ink">
          {prayer.source_book}
          {prayer.chapter ? `, ${prayer.chapter}` : ''}
          {prayer.verse ? ` (${prayer.verse})` : ''}
          {prayer.source ? ` — ${prayer.source}` : ''}
        </p>
      </Section>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-serif text-2xl text-ink">Related Prayers</h2>
          <div className="grid gap-3">
            {related.map((p) => (
              <PrayerCard key={p.id} prayer={p} compact />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">{title}</h2>
      {children}
    </section>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium text-muted">{children}</span>
  );
}
