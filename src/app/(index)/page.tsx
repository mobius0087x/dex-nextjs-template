import { HomeView } from 'src/sections/home/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Liberfi — Your DEX, Live in Minutes | No-code DeFi site builder',
  description:
    'Liberfi is a no-code defi site builder — the web3 landing page builder that ships a full trading stack (spot, perps, prediction) in ten minutes. Launch from the web, a CLI, or an agent.',
  openGraph: {
    title: 'Liberfi — Your DEX, Live in Minutes',
    description:
      'The no-code defi site builder. Launch a DEX with spot, perps, and prediction markets from the web, a CLI, or an agent — in ten minutes.',
    url: 'https://liberfi.io',
    siteName: 'Liberfi',
    images: [
      {
        url: 'https://liberfi.io/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Liberfi — Your DEX, Live in Minutes',
    description:
      'The no-code defi site builder. Ship a full trading stack (spot, perps, prediction) in ten minutes. Agent-native from day one.',
    images: ['https://liberfi.io/twitter-image.jpg'],
    creator: '@liberfi',
    site: '@liberfi',
  },
};

export default function Page() {
  return <HomeView />;
}

