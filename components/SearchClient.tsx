'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Clock, X } from 'lucide-react';
import { SearchInput } from './SearchInput';
import { PrayerCard } from './PrayerCard';
import { useApp } from '@/lib/store';
import { searchPrayers } from '@/lib/search';

export function SearchClient() {
  const params = useSearchParams();
  const initial = params.get('q') ?? '';
  const { recentSearches, addRecentSearch, removeRecentSearch, clearRecentSearches, ready } = useApp();

  const [query, setQuery] = useState(initial);

  // Keep in sync if the user navigates in with a different ?q=.
  useEffect(() => setQuery(initial), [initial]);

  const results = useMemo(() => (query.trim() ? searchPrayers(query, { limit: 50 }) : []), [query]);

  const trimmed = query.trim();
  const showRecents = trimmed.length === 0;
  const showEmpty = trimmed.length > 0 && results.length === 0;

  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-8">
      <SearchInput
        value={query}
        onChange={setQuery}
        autoFocus
        onSubmit={() => addRecentSearch(query)}
      />

      {showRecents && ready && (
        <div className="mt-6">
          {recentSearches.length > 0 ? (
            <>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Recent searches
                </span>
                <button
                  type="button"
                  onClick={clearRecentSearches}
                  className="text-sm font-medium text-accent hover:underline"
                >
                  Clear
                </button>
              </div>
              {recentSearches.map((q) => (
                <div key={q} className="flex items-center gap-3 py-1">
                  <button
                    type="button"
                    onClick={() => setQuery(q)}
                    className="flex flex-1 items-center gap-3 py-2 text-left text-[15px] text-ink"
                  >
                    <Clock className="h-4 w-4 shrink-0 text-muted" />
                    <span className="flex-1">{q}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeRecentSearch(q)}
                    aria-label={`Remove ${q}`}
                    className="text-muted transition-colors hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </>
          ) : (
            <p className="mt-6 text-[15px] text-muted">
              Try “exam”, “fear”, “new house”, “peace”, or a deity like “Hanuman”.
            </p>
          )}
        </div>
      )}

      {showEmpty && (
        <div className="mt-16 text-center">
          <p className="text-lg font-semibold text-ink">No matches</p>
          <p className="mt-1 text-sm text-muted">
            Try a simpler word — the search understands synonyms like “scared” → “fear”.
          </p>
        </div>
      )}

      {!showRecents && !showEmpty && (
        <div className="mt-6 grid gap-3">
          {results.map((h) => (
            <PrayerCard key={h.prayer.id} prayer={h.prayer} />
          ))}
        </div>
      )}
    </div>
  );
}
