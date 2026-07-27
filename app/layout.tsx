import type { Metadata, Viewport } from 'next';
import { Inter, Lora, Noto_Serif_Devanagari } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/store';
import { Header } from '@/components/Header';
import { PRAYERS } from '@/lib/data';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Lora({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  style: ['normal', 'italic'],
});
const devanagari = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-devanagari',
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Shruti — Sacred prayers, with meaning and source',
    template: '%s · Shruti',
  },
  description: `A fully offline library of ${PRAYERS.length} authentic Hindu prayers, each with translation, meaning, and scriptural source. Search runs entirely in your browser.`,
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF8F3' },
    { media: '(prefers-color-scheme: dark)', color: '#151517' },
  ],
};

/**
 * Runs before paint to apply the persisted theme + font scale, preventing a
 * flash of the wrong palette on first load.
 */
const themeScript = `(function(){try{
  var s = JSON.parse(localStorage.getItem('shruti:settings:v1')||'{}');
  var mode = s.themeMode || 'system';
  var dark = mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  if (s.fontScale) document.documentElement.style.fontSize = (16 * s.fontScale) + 'px';
}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${devanagari.variable}`}>
      <body className="min-h-dvh overflow-x-hidden antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <AppProvider>
          <div className="flex min-h-dvh flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-line/70 py-8">
              <div className="mx-auto max-w-6xl px-5 text-sm text-muted">
                Shruti — {PRAYERS.length} prayers, fully offline. No accounts, no tracking.
              </div>
            </footer>
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
