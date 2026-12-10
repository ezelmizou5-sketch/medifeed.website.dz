import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/index.css';
import { LanguageProvider } from '@/context/LanguageContext';
import SplashScreen from '@/components/SplashScreen';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'MEDIFEED | Livestock & Poultry Feed Manufacturing',
  description: 'MEDIFEED is a specialized manufacturer of high-quality livestock and poultry feed, delivering scientifically formulated nutrition solutions for optimal animal health and performance.',
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fmedifeed7682back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.21" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.3" /></head>
      <body>
        <SplashScreen />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
