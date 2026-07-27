import MiniSearch from 'minisearch';
import type { Prayer, SearchHit } from '@/types/prayer';
import { PRAYERS, getPrayerById } from '@/data';
import { expandQuery } from './synonyms';

/**
 * Offline search engine.
 *
 * MiniSearch builds an in-memory inverted index over the bundled prayers. On
 * top of it we add a synonym-expansion layer (see synonyms.ts) so conceptual
 * queries ("exam", "fear") resolve to prayers tagged with related words.
 *
 * No network, no AI, no per-query cost. Scales comfortably to tens of
 * thousands of documents — index build is a one-time cost at startup.
 */

// Fields are boosted by how strongly a match there signals relevance.
const FIELD_BOOST = {
  title: 6,
  tags: 5,
  deity: 4,
  category: 4,
  when_to_recite: 2,
  benefits: 2,
  meaning: 1,
} as const;

type IndexedPrayer = {
  id: string;
  title: string;
  deity: string;
  category: string;
  tags: string; // space-joined for indexing
  when_to_recite: string;
  benefits: string;
  meaning: string;
};

function toIndexed(p: Prayer): IndexedPrayer {
  return {
    id: p.id,
    title: p.title,
    deity: p.deity,
    category: p.category,
    tags: p.tags.join(' '),
    when_to_recite: p.when_to_recite,
    benefits: p.benefits,
    meaning: p.meaning,
  };
}

const mini = new MiniSearch<IndexedPrayer>({
  idField: 'id',
  fields: ['title', 'deity', 'category', 'tags', 'when_to_recite', 'benefits', 'meaning'],
  storeFields: ['id'],
  searchOptions: {
    boost: FIELD_BOOST,
    fuzzy: 0.2, // tolerate typos (~1 edit per 5 chars)
    prefix: true, // match partial words as they're typed
    combineWith: 'OR',
  },
});

mini.addAll(PRAYERS.map(toIndexed));

export interface SearchOptions {
  deity?: string;
  category?: string;
  difficulty?: Prayer['difficulty'];
  language?: string;
  limit?: number;
}

/**
 * Run a search. Empty/whitespace queries return an empty list (callers should
 * show browse/quick-chips instead). Filters are applied after ranking.
 */
export function searchPrayers(query: string, opts: SearchOptions = {}): SearchHit[] {
  const terms = expandQuery(query);
  if (terms.length === 0) return [];

  // Original tokens rank higher than synonym-expanded ones: run the raw query
  // first, then merge in expanded results without overriding better scores.
  const raw = mini.search(query);
  const expanded = mini.search(terms.join(' '));

  const bestScore = new Map<string, { score: number; terms: Set<string> }>();
  const absorb = (results: typeof raw, weight: number) => {
    for (const r of results) {
      const prev = bestScore.get(r.id);
      const score = r.score * weight;
      if (!prev || score > prev.score) {
        bestScore.set(r.id, {
          score,
          terms: new Set([...(prev?.terms ?? []), ...r.terms]),
        });
      } else {
        for (const t of r.terms) prev.terms.add(t);
      }
    }
  };
  absorb(raw, 1.0);
  absorb(expanded, 0.6);

  let hits: SearchHit[] = [];
  for (const [id, { score, terms: matched }] of bestScore) {
    const prayer = getPrayerById(id);
    if (!prayer) continue;
    if (!passesFilters(prayer, opts)) continue;
    hits.push({ prayer, score, terms: Array.from(matched) });
  }

  hits.sort((a, b) => b.score - a.score);
  if (opts.limit) hits = hits.slice(0, opts.limit);
  return hits;
}

/** Browse without a text query — used by category/deity filter screens. */
export function filterPrayers(opts: SearchOptions = {}): Prayer[] {
  return PRAYERS.filter((p) => passesFilters(p, opts));
}

/** Prayers sharing the most tags with the given one (for "Related prayers"). */
export function relatedPrayers(prayer: Prayer, limit = 5): Prayer[] {
  const tagSet = new Set(prayer.tags);
  return PRAYERS.filter((p) => p.id !== prayer.id)
    .map((p) => ({
      p,
      shared: p.tags.reduce((n, t) => n + (tagSet.has(t) ? 1 : 0), 0),
    }))
    .filter((x) => x.shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map((x) => x.p);
}

function passesFilters(p: Prayer, opts: SearchOptions): boolean {
  if (opts.deity && p.deity !== opts.deity) return false;
  if (opts.category && p.category !== opts.category) return false;
  if (opts.difficulty && p.difficulty !== opts.difficulty) return false;
  if (opts.language && p.original_language !== opts.language) return false;
  return true;
}
