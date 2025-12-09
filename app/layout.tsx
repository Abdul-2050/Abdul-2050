import type { Metadata } from 'next';
import { Montserrat, Open_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AppProviders } from '@/providers/AppProviders';

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });
const openSans = Open_Sans({ subsets: ['latin'], variable: '--font-open-sans' });

export const metadata: Metadata = {
  title: 'LuxeCommerce | Headless WooCommerce on Next.js',
  description: 'Production-ready, animated WooCommerce storefront built with Next.js, Tailwind, and Framer Motion.',
  openGraph: {
    title: 'LuxeCommerce | Headless WooCommerce',
    description: 'Modern e-commerce UX for WooCommerce powered by Next.js.',
    url: 'https://your-frontend-url.com',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
        width: 1200,
        height: 630,
        alt: 'LuxeCommerce hero'
      }
    ]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${montserrat.variable} ${openSans.variable} bg-[#f8fafc] font-sans text-slate-900`}>
        <AppProviders>
          <Header />
          <main className="mx-auto min-h-screen w-full max-w-7xl px-6 pb-24 pt-10">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
