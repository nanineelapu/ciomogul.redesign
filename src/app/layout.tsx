import type { Metadata } from 'next';
import './globals.css';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { Preloader } from '@/components/Preloader';

export const metadata: Metadata = {
  title: 'The CIO Mogul — Business, Technology & Leadership Magazine',
  description:
    'Global business news, digital magazines, Hall of Fame leaders, Women Spotlight, podcasts, and Partners & Vendors.',
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-ivoryBg text-ink font-sans antialiased selection:bg-goldLight selection:text-obsidian"
      >
        <SmoothScrollProvider>
          <Preloader />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
