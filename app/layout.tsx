import type { Metadata, Viewport } from 'next';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/jetbrains-mono/400.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Anurag Tiwari · Software Engineer & Cyber Security',
  description: 'Portfolio of Anurag Tiwari — Software Engineer and Cyber Security Specialist.',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo@2x.png',
  },
  openGraph: {
    title: 'Anurag Tiwari · Portfolio',
    description: 'Software Engineer and Cyber Security Specialist.',
    images: ['/photos/og.jpg'],
  },
};

export const viewport: Viewport = { themeColor: '#000000', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
