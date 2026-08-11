'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGuestLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const { token, user } = await api.guestLogin();
      localStorage.setItem('task-app-token', token);
      localStorage.setItem('task-app-user', JSON.stringify(user));
      router.push('/board');
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[rgb(var(--bg))] px-4">
      <div className="w-full max-w-sm text-center">
        <div className="mb-6 flex items-center justify-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-accent text-xs font-bold text-accent-fg">
            T
          </div>
          <span className="text-sm font-medium text-[rgb(var(--muted))]">TaskBoard</span>
        </div>

        <h1 className="mb-1 text-xl font-semibold">Let&apos;s get back on track</h1>
        <p className="mb-6 text-sm text-[rgb(var(--muted))]">
          Enter your email below to login to your account.
        </p>

        {error && (
          <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950">
            {error}
          </p>
        )}

        <button
          onClick={handleGuestLogin}
          disabled={loading}
          className="mb-2 w-full rounded-lg bg-[rgb(var(--text))] px-4 py-2.5 text-sm font-medium text-[rgb(var(--bg))] transition hover:opacity-90 disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Continue as Guest'}
        </button>

        <button
          onClick={() =>
            setError('Google login is not wired up in this demo — please continue as guest.')
          }
          className="w-full rounded-lg border border-[rgb(var(--border))] px-4 py-2.5 text-sm font-medium hover:bg-[rgb(var(--surface))]"
        >
          <span className="mr-2">G</span>Login with Google
        </button>

        <p className="mt-4 text-xs text-[rgb(var(--muted))]">
          By clicking continue, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
