import './globals.css';
import type { Metadata } from 'next';
import { Inter, Anton } from 'next/font/google';
import Navbar from '@/components/sections/navbar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SafeSphere AI — Your Intelligent Digital Safety Companion',
  description:
    'SafeSphere AI is an intelligent digital safety companion for teenagers and families. AI-powered content analysis, media coaching, emotional support, and digital missions.',
  metadataBase: new URL('https://safesphere.ai'),
  openGraph: {
    title: 'SafeSphere AI — Your Intelligent Digital Safety Companion',
    description:
      'An intelligent digital safety companion for teenagers and families.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SafeSphere AI',
    description:
      'Your Intelligent Digital Safety Companion for teenagers and families.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable}`}>
      <body className="bg-[#161711] font-sans text-white antialiased">
        <div className="grain-overlay" />
        <div className="vignette" />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
