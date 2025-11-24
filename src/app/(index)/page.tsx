import { HomeView } from 'src/sections/home/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Build Your Own DEX in 10 Mins | Zero-Code DeFi Platform | Liberfi',
  description:
    'Deploy your branded DEX with built-in aggregation, smart signals, and growth tools. No coding required. Launch in 10 mins with automatic token economics and multi-chain trading.',
  openGraph: {
    title: 'Liberfi - Build Your Own DEX in 10Mins',
    description:
      'Deploy your branded DEX with built-in aggregation, smart signals, and growth tools. No coding required. Launch in 10 mins with automatic token economics and multi-chain trading.',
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
    title: 'Liberfi - Build Your Full-stack DEX in 10 Minutes',
    description:
      'Deploy your branded DEX with built-in aggregation, smart signals, and growth tools. No coding required. Launch in 10 mins with automatic token economics and multi-chain trading.',
    images: ['https://liberfi.io/twitter-image.jpg'],
    creator: '@liberfi',
    site: '@liberfi',
  },
};

export default function Page() {
  return <HomeView />;
}

