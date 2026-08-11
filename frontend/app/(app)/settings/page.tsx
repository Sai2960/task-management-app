'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTheme } from '../../lib/theme-context';
import { ACCENT_COLORS } from '../../lib/constants';

export default function SettingsPage() {
  const router = useRouter();
  const { mode, accent, setMode, setAccent } = useTheme();
  const [name, setName] = useState('');
  const [title, setTitle] = useState('Guest');

  useEffect(() => {
    const stored = localStorage.getItem('task-app-user');
    if (stored) {
      const user = JSON.parse(stored);
      setName(user.name || '');
      setTitle(user.title || 'Guest');
    }
  }, []);

  // Persist name/title changes back to localStorage
  useEffect(() => {
    const stored = localStorage.getItem('task-app-user');
    const user = stored ? JSON.parse(stored) : {};
    localStorage.setItem(
      'task-app-user',
      JSON.stringify({ ...user, name, title })
    );
  }, [name, title]);

  const handleLeave = () => {
    localStorage.removeItem('task-app-token');
    localStorage.removeItem('task-app-user');
    router.push('/login');
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
      <Link href="/board" className="mb-4 inline-block text-sm text-[rgb(var(--muted))] hover:text-accent">
        ← Back to app
      </Link>

      <h1 className="mb-6 text-xl font-semibold">Profile</h1>

      <section className="mb-8 rounded-card border border-[rgb(var(--border))] bg-[rgb(var(--surface))]">
        <Row label="Profile picture">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-fg">
            {name.charAt(0) || 'G'}
          </span>
        </Row>
        <Row label="Full name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-48 rounded-md border border-[rgb(var(--border))] bg-transparent px-2 py-1 text-sm text-right outline-none"
          />
        </Row>
        <Row label="Title" hint="Your job title or role">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-48 rounded-md border border-[rgb(var(--border))] bg-transparent px-2 py-1 text-sm text-right outline-none"
          />
        </Row>
      </section>

      <section className="mb-8 rounded-card border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-4">
        <p className="mb-3 text-sm font-medium">Theme</p>
        <div className="mb-4 flex gap-2">
          {(['light', 'dark'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 rounded-lg border px-3 py-2 text-sm capitalize ${
                mode === m
                  ? 'border-accent bg-accent/10 font-medium text-accent'
                  : 'border-[rgb(var(--border))] hover:bg-[rgb(var(--bg))]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <p className="mb-3 text-sm font-medium">Color Mode</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {ACCENT_COLORS.map((c) => (
            <button
              key={c.id}
              onClick={() => setAccent(c.id)}
              className={`flex flex-col items-center gap-1.5 rounded-lg border p-2 text-xs ${
                accent === c.id
                  ? 'border-accent'
                  : 'border-[rgb(var(--border))] hover:bg-[rgb(var(--bg))]'
              }`}
            >
              <span
                className="h-5 w-5 rounded-full"
                style={{ backgroundColor: c.swatch }}
              />
              {c.label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-card border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-4">
        <p className="mb-1 text-sm font-medium">Workspace access</p>
        <div className="flex items-center justify-between">
          <p className="text-xs text-[rgb(var(--muted))]">Remove yourself from the workspace</p>
          <button
            onClick={handleLeave}
            className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
          >
            Leave Workspace
          </button>
        </div>
      </section>
    </main>
  );
}

function Row({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between border-b border-[rgb(var(--border))] px-4 py-3 last:border-0">
      <div>
        <p className="text-sm">{label}</p>
        {hint && <p className="text-xs text-[rgb(var(--muted))]">{hint}</p>}
      </div>
      {children}
    </div>
  );
}
