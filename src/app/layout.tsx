import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import SmoothScroll from '@/components/animations/SmoothScroll';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AURUM | Find Products Worth Buying - Premium Curated Product Discovery',
  description:
    'Discover authenticated, editor-curated premium tech, lifestyle accessories, and luxury instruments from trusted global brands like Apple, Sony, and Samsung.',
  keywords: ['luxury tech', 'affiliate discovery', 'premium products', 'best flagships', 'curated electronics', 'best laptops'],
  authors: [{ name: 'AURUM Curation Board' }],
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'AURUM | Premium Product Discovery Platform',
    description: 'Find products worth buying. High-fidelity electronics, designer items, and home systems curated for modern living.',
    url: '/',
    siteName: 'AURUM',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AURUM Premium Product Discovery',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AURUM | Curated Product Discoveries',
    description: 'Skip the noise. Explore hand-picked premium items worth buying.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0B0F] text-[#F4F4F7] font-sans antialiased">
        <SmoothScroll>
          <Header />
          <main className="flex-grow pt-24">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
