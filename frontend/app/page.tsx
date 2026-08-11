'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Landing route: bounce to /board if already logged in, else /login.
export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('task-app-token');
    router.replace(token ? '/board' : '/login');
  }, [router]);

  return (
    <div className="flex h-screen items-center justify-center text-sm text-gray-400">
      Loading...
    </div>
  );
}
