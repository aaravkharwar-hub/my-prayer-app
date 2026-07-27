import type { Metadata } from 'next';
import { SettingsPanel } from '@/components/SettingsPanel';

export const metadata: Metadata = { title: 'Settings' };

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-10">
      <h1 className="font-serif text-3xl font-medium text-ink">Settings</h1>
      <SettingsPanel />
    </div>
  );
}
