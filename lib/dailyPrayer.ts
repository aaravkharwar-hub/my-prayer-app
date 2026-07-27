import { PRAYERS } from './data';
import type { Prayer } from './types';

/** Days since the Unix epoch (local time), used to seed the daily pick. */
function dayIndex(date = new Date()): number {
  const local = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor(local.getTime() / 86_400_000);
}

/**
 * Deterministic "Prayer of the Day": the same for everyone on a given date,
 * and stable across reloads — no randomness, no storage needed.
 */
export function prayerOfTheDay(date = new Date()): Prayer | undefined {
  if (PRAYERS.length === 0) return undefined;
  return PRAYERS[dayIndex(date) % PRAYERS.length];
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const m = Math.round(seconds / 60);
  return `${m} min`;
}

export function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
