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
    default: 'Liberfi — Your DEX, Live in Minutes | No-code DeFi site builder',
    template: `%s - ${CONFIG.site.name}`,
  },
  description:
    'Liberfi is a no-code defi site builder — the web3 landing page builder that ships a full trading stack (spot, perps, prediction) in ten minutes. Launch from the web, a CLI, or an agent.',
  keywords: [
    'no-code defi',
    'defi site builder',
    'web3 landing page builder',
    'DEX builder',
    'agent-native DeFi',
    'perpetual DEX',
    'prediction markets',
    'Solana DEX',
    'Hyperliquid perps',
    'UMA oracle',
  ],
  authors: [{ name: 'Liberfi' }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: 'https://liberfi.io',
    title: 'Liberfi — Your DEX, Live in Minutes',
    description:
      'The no-code defi site builder. Launch a DEX with spot, perps, and prediction markets from the web, a CLI, or an agent — in ten minutes.',
    siteName: 'Liberfi',
    locale: 'en_US',
    images: [
      {
        url: 'https://liberfi.io/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Liberfi — Your DEX, Live in Minutes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@liberfi',
    creator: '@liberfi',
    title: 'Liberfi — Your DEX, Live in Minutes',
    description:
      'The no-code defi site builder. Ship a full trading stack (spot, perps, prediction) in ten minutes. Agent-native from day one.',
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
