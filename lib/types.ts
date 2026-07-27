/**
 * The canonical shape of a prayer record. Every entry in every /data JSON file
 * must conform to this. Optional fields may be omitted per entry.
 */
export type Difficulty = 'short' | 'medium' | 'long';

export interface Prayer {
  /** Stable unique id, e.g. "ganesh-vakratunda". Never reuse or change. */
  id: string;
  title: string;
  deity: string;
  /** Primary situational category, e.g. "Protection", "Education". */
  category: string;
  /** Free-form keywords that power search. Lowercase, singular preferred. */
  tags: string[];

  original_language: string; // e.g. "Sanskrit"
  script: string; // e.g. "Devanagari"

  original_text: string;
  transliteration: string;
  english_translation: string;
  meaning: string;

  when_to_recite: string;
  benefits: string;

  /** Attribution / tradition, e.g. "Tulsidas". */
  source: string;
  /** Named text, e.g. "Rig Veda". */
  source_book: string;
  chapter?: string;
  verse?: string;

  /** Optional bundled audio key; null when none. */
  audio?: string | null;

  difficulty: Difficulty;
  /** Estimated recitation time in seconds. */
  duration: number;
}

/** A search hit: the prayer plus engine metadata. */
export interface SearchHit {
  prayer: Prayer;
  score: number;
  /** Which tokens/tags matched, for UI highlighting/debug. */
  terms: string[];
}

/** The dimensions the Browse section can filter by. */
export type FilterType = 'category' | 'deity' | 'language' | 'difficulty';
