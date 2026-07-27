import type { Prayer } from '@/types/prayer';

// ---------------------------------------------------------------------------
// PRAYER REGISTRY
//
// To add a new prayer collection: drop a `whatever.json` file in this folder
// (an array of Prayer objects) and add ONE import + one spread entry below.
//
// Metro bundles JSON statically, so a require/import line is unavoidable — but
// this is the ONLY code you touch. Nothing else in the app needs changing.
// ---------------------------------------------------------------------------

import ganesh from './ganesh.json';
import saraswati from './saraswati.json';
import shiva from './shiva.json';
import vishnu from './vishnu.json';
import lakshmi from './lakshmi.json';
import hanuman from './hanuman.json';
import devi from './devi.json';
import krishna from './krishna.json';
import rama from './rama.json';
import universal from './universal.json';

const collections: Prayer[][] = [
  ganesh as Prayer[],
  saraswati as Prayer[],
  shiva as Prayer[],
  vishnu as Prayer[],
  lakshmi as Prayer[],
  hanuman as Prayer[],
  devi as Prayer[],
  krishna as Prayer[],
  rama as Prayer[],
  universal as Prayer[],
];

/** Flat, de-duplicated list of every prayer in the app. */
export const PRAYERS: Prayer[] = dedupeById(collections.flat());

/** O(1) lookup by id. */
export const PRAYER_BY_ID: Map<string, Prayer> = new Map(
  PRAYERS.map((p) => [p.id, p])
);

export function getPrayerById(id: string): Prayer | undefined {
  return PRAYER_BY_ID.get(id);
}

function dedupeById(list: Prayer[]): Prayer[] {
  const seen = new Set<string>();
  const out: Prayer[] = [];
  for (const p of list) {
    if (seen.has(p.id)) {
      if (__DEV__) console.warn(`[data] Duplicate prayer id skipped: ${p.id}`);
      continue;
    }
    seen.add(p.id);
    out.push(p);
  }
  return out;
}
