'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from '../lib/theme-context';
import { ACCENT_COLORS } from '../lib/constants';

const NAV_ITEMS = [
  { href: '/board', label: 'Tasks', icon: '☰' },
  { href: '/projects', label: 'Projects', icon: '▦' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { mode, accent, setMode, setAccent } = useTheme();
  const [userName, setUserName] = useState('Guest');
  const [menuOpen, setMenuOpen] = useState(false);
  const [subMenu, setSubMenu] = useState<'theme' | 'color' | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem('task-app-user');
    if (stored) setUserName(JSON.parse(stored).name);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setSubMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('task-app-token');
    localStorage.removeItem('task-app-user');
    router.push('/login');
  };

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-[rgb(var(--border))] bg-[rgb(var(--sidebar))]">
      {/* Workspace switcher / avatar menu */}
      <div className="relative border-b border-[rgb(var(--border))] p-3" ref={menuRef}>
        <button
          onClick={() => {
            setMenuOpen((v) => !v);
            setSubMenu(null);
          }}
          className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left hover:bg-[rgb(var(--surface))]"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-fg">
            {userName.charAt(0)}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium">{userName}</p>
          </div>
          <span className="text-xs text-[rgb(var(--muted))]">⌄</span>
        </button>

        {menuOpen && (
          <div className="absolute left-3 top-full z-20 mt-1 w-56 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-1 shadow-lg">
            {subMenu === null && (
              <>
                <MenuRow label="Change Theme" onClick={() => setSubMenu('theme')} arrow />
                <MenuRow label="Color Mode" onClick={() => setSubMenu('color')} arrow />
                <Link
                  href="/settings"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm hover:bg-[rgb(var(--bg))]"
                >
                  Settings
                </Link>
                <div className="my-1 border-t border-[rgb(var(--border))]" />
                <button
                  onClick={handleLogout}
                  className="block w-full rounded-md px-3 py-2 text-left text-sm text-red-500 hover:bg-[rgb(var(--bg))]"
                >
                  Log out
                </button>
              </>
            )}

            {subMenu === 'theme' && (
              <>
                <MenuRow label="← Back" onClick={() => setSubMenu(null)} />
                {(['light', 'dark'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm capitalize hover:bg-[rgb(var(--bg))]"
                  >
                    {m}
                    {mode === m && <span>✓</span>}
                  </button>
                ))}
              </>
            )}

            {subMenu === 'color' && (
              <>
                <MenuRow label="← Back" onClick={() => setSubMenu(null)} />
                {ACCENT_COLORS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setAccent(c.id)}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-[rgb(var(--bg))]"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-sm"
                        style={{ backgroundColor: c.swatch }}
                      />
                      {c.label}
                    </span>
                    {accent === c.id && <span>✓</span>}
                  </button>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 p-2">
        {NAV_ITEMS.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition ${
                active
                  ? 'bg-accent/10 font-medium text-accent'
                  : 'text-[rgb(var(--muted))] hover:bg-[rgb(var(--surface))] hover:text-[rgb(var(--text))]'
              }`}
            >
              <span className="w-4 text-center text-xs">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

function MenuRow({
  label,
  onClick,
  arrow,
}: {
  label: string;
  onClick: () => void;
  arrow?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-[rgb(var(--bg))]"
    >
      {label}
      {arrow && <span className="text-[rgb(var(--muted))]">›</span>}
    </button>
  );
}
