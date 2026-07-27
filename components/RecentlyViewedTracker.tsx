'use client';

import { useEffect } from 'react';
import { useApp } from '@/lib/store';

/** Records a prayer view in the store when the detail page mounts. */
export function RecentlyViewedTracker({ id }: { id: string }) {
  const { addRecentlyViewed, ready } = useApp();
  useEffect(() => {
    if (ready) addRecentlyViewed(id);
  }, [ready, id, addRecentlyViewed]);
  return null;
}
