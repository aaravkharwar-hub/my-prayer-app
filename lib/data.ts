import type { Prayer } from './types';

// ---------------------------------------------------------------------------
// PRAYER REGISTRY
//
// To add a new prayer collection: drop a `whatever.json` file in /data (an
// array of Prayer objects) and add ONE import + one entry to `collections`.
// Everything else — search index, routes, browse filters — updates itself.
// ---------------------------------------------------------------------------

import ganesh from '@/data/ganesh.json';
import saraswati from '@/data/saraswati.json';
import shiva from '@/data/shiva.json';
import vishnu from '@/data/vishnu.json';
import lakshmi from '@/data/lakshmi.json';
import hanuman from '@/data/hanuman.json';
import devi from '@/data/devi.json';
import krishna from '@/data/krishna.json';
import rama from '@/data/rama.json';
import universal from '@/data/universal.json';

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

function dedupeById(list: Prayer[]): Prayer[] {
  const seen = new Set<string>();
  const out: Prayer[] = [];
  for (const p of list) {
    if (seen.has(p.id)) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn(`[data] Duplicate prayer id skipped: ${p.id}`);
      }
      continue;
    }
    seen.add(p.id);
    out.push(p);
  }
  return out;
}

/** Flat, de-duplicated list of every prayer in the app. */
export const PRAYERS: Prayer[] = dedupeById(collections.flat());

/** O(1) lookup by id. */
export const PRAYER_BY_ID: Map<string, Prayer> = new Map(
  PRAYERS.map((p) => [p.id, p])
);

export function getPrayerById(id: string): Prayer | undefined {
  return PRAYER_BY_ID.get(id);
}
