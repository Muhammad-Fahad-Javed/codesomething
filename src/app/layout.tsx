// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'CodeSomething — Learn C++, Practice & Build Projects',
    template: '%s | CodeSomething',
  },
  description:
    'Learn C++ through practical lessons, challenging problems, and real projects designed to help you become a better programmer.',
  keywords: 'C++, learn C++, programming, coding, education, C++ tutorials',
  openGraph: {
    title: 'CodeSomething — Learn C++, Practice & Build Projects',
    description:
      'Learn C++ through practical lessons, challenging problems, and real projects designed to help you become a better programmer.',
    url: 'https://codesomething.dev',
    siteName: 'CodeSomething',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CodeSomething — Learn C++, Practice & Build Projects',
    description:
      'Learn C++ through practical lessons, challenging problems, and real projects designed to help you become a better programmer.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
