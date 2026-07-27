'use client';

import { Search, X } from 'lucide-react';

export function SearchInput({
  value,
  onChange,
  onSubmit,
  placeholder = 'What would you like help with?',
  autoFocus = false,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  return (
    <div className="flex h-14 items-center gap-3 rounded-2xl border border-line bg-surface px-4 shadow-card">
      <Search className="h-5 w-5 shrink-0 text-muted" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSubmit?.();
        }}
        placeholder={placeholder}
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={autoFocus}
        aria-label="Search prayers"
        autoCorrect="off"
        className="h-full flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="text-muted transition-colors hover:text-ink"
        >
          <X className="h-[18px] w-[18px]" />
        </button>
      )}
    </div>
  );
}
