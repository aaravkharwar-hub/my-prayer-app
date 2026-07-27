import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SearchClient } from '@/components/SearchClient';

export const metadata: Metadata = { title: 'Search' };

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-5 pt-8 text-muted">Loading…</div>}>
      <SearchClient />
    </Suspense>
  );
}
