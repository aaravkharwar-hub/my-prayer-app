import Link from 'next/link';
import { Search, Sparkles, ChevronRight } from 'lucide-react';
import { ChipLink } from '@/components/Chip';
import { RecentlyViewed } from '@/components/RecentlyViewed';
import { QUICK_CHIPS } from '@/lib/taxonomy';
import { prayerOfTheDay } from '@/lib/dailyPrayer';

export default function HomePage() {
  const daily = prayerOfTheDay();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-12 sm:pt-16">
      {/* Hero */}
      <section className="text-center">
        <p className="mb-4 font-devanagari text-lg text-accent">श्रुति</p>
        <h1 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl">
          Shruti
        </h1>
        <p className="mt-4 font-serif text-lg italic text-muted sm:text-xl">
          Sacred prayers, with meaning and source.
        </p>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          A fully offline library of authentic Hindu prayers — each with transliteration,
          translation, meaning, and scriptural citation.
        </p>
      </section>

      {/* Search entry */}
      <Link
        href="/search"
        className="mt-9 flex h-14 items-center gap-3 rounded-2xl border border-line bg-surface px-4 text-muted shadow-card transition-colors duration-200 hover:border-accent/50"
      >
        <Search className="h-5 w-5" />
        <span className="text-[15px]">What would you like help with?</span>
      </Link>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {QUICK_CHIPS.map((c) => (
          <ChipLink key={c.query} href={`/search?q=${encodeURIComponent(c.query)}`} label={c.label} />
        ))}
      </div>

      {/* Prayer of the Day */}
      {daily && (
        <section className="mt-14">
          <SectionTitle>Prayer of the Day</SectionTitle>
          <Link
            href={`/prayer/${daily.id}`}
            className="group block rounded-2xl border border-line bg-accent-soft/20 p-6 transition-colors duration-200 hover:border-accent/50"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent">
                <Sparkles className="h-4 w-4" />
                {daily.deity}
              </span>
              <ChevronRight className="h-5 w-5 text-accent transition-transform duration-200 group-hover:translate-x-0.5" />
            </div>
            <h3 className="mt-2 font-serif text-2xl font-medium text-ink">{daily.title}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{daily.benefits}</p>
          </Link>
        </section>
      )}

      {/* Recently viewed (client, reads localStorage) */}
      <RecentlyViewed />
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 font-serif text-2xl text-ink">{children}</h2>;
}
