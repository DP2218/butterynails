import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SITE } from '@/data/site';
import './globals.css';

export const metadata: Metadata = {
  title: `${SITE.fullName} — Nail Care & Custom Designs, Vadodara`,
  description:
    'Buttery Nails by Tinal in Vadodara: nail care, gel extensions, chrome & cat-eye finishes, bridal & festive sets, and custom reusable press-on nails. Because your nails deserve the best.',
  openGraph: {
    type: 'website',
    title: `${SITE.fullName} — Nail Care & Custom Designs, Vadodara`,
    description:
      'Nail care, gel extensions, chrome & cat-eye finishes, bridal sets, and custom reusable press-on nails handcrafted by Tinal in Vadodara.',
  },
  twitter: { card: 'summary' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap"
        />
      </head>
      <body className="bg-ivory text-charcoal antialiased selection:bg-champagne selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
