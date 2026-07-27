'use client';

import { Heart } from 'lucide-react';
import { useApp } from '@/lib/store';

/**
 * Heart toggle bound to the favorites store. `stopPropagation` keeps taps from
 * bubbling to an enclosing card link.
 */
export function FavoriteButton({
  id,
  size = 22,
  className = '',
}: {
  id: string;
  size?: number;
  className?: string;
}) {
  const { isFavorite, toggleFavorite } = useApp();
  const fav = isFavorite(id);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(id);
      }}
      aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
      aria-pressed={fav}
      className={`text-muted transition-colors hover:text-accent ${className}`}
    >
      <Heart
        style={{ width: size, height: size }}
        className={fav ? 'fill-accent text-accent' : ''}
      />
    </button>
  );
}
