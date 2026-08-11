import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from './lib/theme-context';

export const metadata: Metadata = {
  title: 'TaskBoard',
  description: 'A simple task management app',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
