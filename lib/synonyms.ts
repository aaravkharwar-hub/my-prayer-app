/**
 * Synonym / concept map for query expansion.
 *
 * Keys and values are lowercase. When a user's query contains a key (or any of
 * its values), the engine also searches for the whole related group. This is
 * what lets "exam" find prayers tagged only with "study" or "knowledge", and
 * "scared" find those tagged "fear".
 *
 * Groups are bidirectional: every word in a group expands to the others.
 * Add freely — this is pure data and needs no code changes.
 */
const GROUPS: string[][] = [
  ['exam', 'exams', 'test', 'study', 'studies', 'studying', 'education', 'learning', 'student', 'students', 'school', 'college', 'knowledge', 'memory', 'concentration', 'focus', 'intelligence', 'wisdom'],
  ['fear', 'scared', 'afraid', 'anxiety', 'anxious', 'worry', 'worried', 'stress', 'panic', 'nervous', 'courage', 'confidence', 'brave', 'fearless'],
  ['health', 'healing', 'heal', 'sick', 'sickness', 'illness', 'ill', 'disease', 'recovery', 'recover', 'surgery', 'hospital', 'wellbeing', 'wellness', 'cure'],
  ['money', 'wealth', 'rich', 'prosperity', 'prosperous', 'abundance', 'fortune', 'finance', 'financial', 'income', 'success', 'business'],
  ['job', 'career', 'work', 'business', 'success', 'promotion', 'interview', 'startup', 'new business'],
  ['protection', 'protect', 'safety', 'safe', 'guard', 'shield', 'evil', 'negativity', 'negative', 'danger'],
  ['travel', 'journey', 'trip', 'flight', 'travelling', 'traveling', 'safety'],
  ['peace', 'calm', 'calmness', 'tranquility', 'serenity', 'relax', 'relaxation', 'quiet', 'stillness'],
  ['sleep', 'sleeping', 'bed', 'bedtime', 'night', 'rest', 'insomnia'],
  ['morning', 'wake', 'waking', 'dawn', 'sunrise', 'daybreak'],
  ['evening', 'dusk', 'sunset', 'night'],
  ['death', 'dying', 'mourning', 'grief', 'grieving', 'loss', 'bereavement', 'funeral', 'passing'],
  ['wedding', 'marriage', 'married', 'bride', 'groom'],
  ['home', 'house', 'new house', 'housewarming', 'griha pravesh'],
  ['children', 'child', 'kids', 'baby', 'son', 'daughter'],
  ['pregnancy', 'pregnant', 'expecting', 'childbirth', 'birth'],
  ['birthday', 'anniversary', 'celebration'],
  ['start', 'beginning', 'begin', 'new', 'auspicious', 'obstacle', 'obstacles'],
  ['strength', 'power', 'energy', 'might', 'empowerment', 'confidence'],
  ['devotion', 'bhakti', 'love', 'surrender', 'faith'],
  ['meditation', 'meditate', 'mindfulness', 'japa', 'chant', 'chanting', 'mantra'],
];

// Build a fast lookup: word -> set of all related words (including itself).
const EXPANSION = new Map<string, Set<string>>();
for (const group of GROUPS) {
  for (const word of group) {
    const set = EXPANSION.get(word) ?? new Set<string>();
    for (const other of group) set.add(other);
    EXPANSION.set(word, set);
  }
}

/** Expand a single lowercased token to its synonym set (always includes itself). */
export function expandToken(token: string): string[] {
  const set = EXPANSION.get(token);
  return set ? Array.from(set) : [token];
}

/**
 * Expand a full query into a de-duplicated list of search terms.
 * Multi-word phrases in GROUPS (e.g. "new house") are matched too.
 */
export function expandQuery(query: string): string[] {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const out = new Set<string>();

  // Whole-phrase expansion (e.g. "new house", "new business").
  if (EXPANSION.has(normalized)) {
    for (const w of EXPANSION.get(normalized)!) out.add(w);
  }

  for (const t of tokens) {
    for (const w of expandToken(t)) out.add(w);
  }
  return Array.from(out);
}
