import Link from 'next/link';

const base =
  'inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200';

function classesFor(selected: boolean) {
  return selected
    ? `${base} border-accent bg-accent text-paper`
    : `${base} border-line bg-surface text-ink hover:border-accent/50 hover:bg-ink/5`;
}

/** Navigational chip — renders an anchor. */
export function ChipLink({
  href,
  label,
  selected = false,
}: {
  href: string;
  label: string;
  selected?: boolean;
}) {
  return (
    <Link href={href} className={classesFor(selected)}>
      {label}
    </Link>
  );
}

/** Selectable chip — renders a button (used for settings toggles). */
export function ChipButton({
  label,
  selected = false,
  onClick,
}: {
  label: string;
  selected?: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={selected} className={classesFor(selected)}>
      {label}
    </button>
  );
}
