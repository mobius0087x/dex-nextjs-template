import 'src/global.css';

// ----------------------------------------------------------------------

import type { Viewport, Metadata } from 'next';

import { CONFIG } from 'src/config-global';
import { primary } from 'src/theme/core/palette';
import { ThemeProvider } from 'src/theme/theme-provider';
import { getInitColorSchemeScript } from 'src/theme/color-scheme-script';

import { ProgressBar } from 'src/components/progress-bar';
import { PageLoading } from 'src/components/loading-screen';
import { QueryProvider } from 'src/components/query-provider';
import { MotionLazy } from 'src/components/animate/motion-lazy';
import { detectSettings } from 'src/components/settings/server';
import { SettingsDrawer, defaultSettings, SettingsProvider } from 'src/components/settings';

// NOTE: JWT auth is disabled, project uses wallet connection
// import { AuthProvider } from 'src/auth/context/jwt';
import { AuthProvider } from 'src/auth/context/privy';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  metadataBase: new URL('https://liberfi.io'),
  title: {
    default: 'Build Your Own DEX in 10 Mins | Zero-Code DeFi Platform | Liberfi',
    template: `%s - ${CONFIG.site.name}`,
  },
  description:
    'Deploy your branded DEX with built-in aggregation, smart signals, and growth tools. No coding required. Launch in 10 mins with automatic token economics and multi-chain trading.',
  keywords: ['DEX', 'DeFi', 'Decentralized Exchange', 'Zero-Code', 'Blockchain', 'Trading Platform'],
  authors: [{ name: 'Liberfi' }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: 'https://liberfi.io',
    title: 'Liberfi - Build Your Own DEX in 10Mins',
    description:
      'Deploy your branded DEX with built-in aggregation, smart signals, and growth tools. No coding required. Launch in 10 mins with automatic token economics and multi-chain trading.',
    siteName: 'Liberfi',
    locale: 'en_US',
    images: [
      {
        url: 'https://liberfi.io/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Liberfi - Build Your Own DEX in 10Mins',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@liberfi',
    creator: '@liberfi',
    title: 'Liberfi - Build Your Full-stack DEX in 10 Minutes',
    description:
      'Deploy your branded DEX with built-in aggregation, smart signals, and growth tools. No coding required. Launch in 10 mins with automatic token economics and multi-chain trading.',
    images: ['https://liberfi.io/twitter-image.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: primary.main,
};

type Props = {
  children: React.ReactNode;
};

export default async function RootLayout({ children }: Props) {
  const settings = CONFIG.isStaticExport ? defaultSettings : await detectSettings();

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {getInitColorSchemeScript}

        {/* NOTE: JWT AuthProvider is disabled, using simple mock Provider to avoid errors */}
        {/* Can be replaced with wallet connection Provider later */}
        <AuthProvider>
          <QueryProvider>
            <SettingsProvider
              settings={settings}
              caches={CONFIG.isStaticExport ? 'localStorage' : 'cookie'}
            >
              <ThemeProvider>
                <PageLoading>
                  <MotionLazy>
                    <ProgressBar />
                    <SettingsDrawer />
                    {children}
                  </MotionLazy>
                </PageLoading>
              </ThemeProvider>
            </SettingsProvider>
          </QueryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
