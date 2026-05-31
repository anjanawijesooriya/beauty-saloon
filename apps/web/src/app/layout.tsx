import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/providers';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: {
    default: 'GlowHer — Beauty Salon Platform',
    template: '%s | GlowHer',
  },
  description:
    'Book beauty appointments with top stylists. Natural hair, bridal, facials & makeup — all in one place.',
  keywords: ['beauty salon', 'hair stylist', 'bridal makeup', 'facials', 'natural hair'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
          <Toaster position="top-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
