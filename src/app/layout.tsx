import type { Metadata } from 'next';
import { Sarabun } from 'next/font/google';
import { Providers } from '@/components/layout/Providers';
import './globals.css';

const sarabun = Sarabun({
  variable: '--font-sarabun',
  subsets: ['latin', 'thai'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Patcharapon Matsuden — Portfolio',
  description: 'Frontend Developer & UI/UX Designer. First-year Computer Engineering student at Prince of Songkhla University.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning className={sarabun.variable}>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
