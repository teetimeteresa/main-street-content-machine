import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import SiteShell from '@/components/layout/SiteShell';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Main Street Content Machine | Social Media Marketing for Small Business',
  description:
    'Stop staring at a blank screen wondering what to post. Get monthly social media captions, email ideas, and content calendars made for your small business.',
  keywords: ['social media content for small business', 'marketing for boutiques', 'content calendar'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-cream-50 text-navy-900 antialiased`}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
