import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center">
      <p className="font-devanagari text-lg text-accent">श्रुति</p>
      <h1 className="mt-3 font-serif text-4xl font-medium text-ink">Page not found</h1>
      <p className="mt-2 text-muted">The prayer or page you’re looking for doesn’t exist.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-transform duration-200 ease-calm hover:-translate-y-0.5"
      >
        Back home
      </Link>
    </div>
  );
}
