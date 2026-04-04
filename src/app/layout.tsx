import type { Metadata } from 'next';
import { Instrument_Sans } from 'next/font/google';
import '@/styles/globals.css';
import ClientProviders from '@/providers/ClientProviders';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
});

export const metadata: Metadata = {
  title: 'NexusAI — Find Your Perfect AI Model',
  description:
    'Discover, compare, and connect with 347+ AI models through guided discovery. No tech background needed.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={instrumentSans.variable}
        style={{ fontFamily: "var(--font-instrument-sans), 'Instrument Sans', sans-serif" }}
      >
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
