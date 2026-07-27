import type { Metadata } from 'next';
import { FavoritesList } from '@/components/FavoritesList';

export const metadata: Metadata = { title: 'Favorites' };

export default function FavoritesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-10">
      <h1 className="font-serif text-3xl font-medium text-ink">Favorites</h1>
      <FavoritesList />
    </div>
  );
}
