'use client';

import Stack from '@mui/material/Stack';

import { secondaryFont } from 'src/theme/core/typography';

import { V8 } from './_v8/primitives';
import { FAQItem } from './_v8/widgets';

// ----------------------------------------------------------------------
// V8 FAQs — 6 Q&As in a tight single-column accordion. Replaces legacy prod
// FAQs (9 questions, dense). Keeps all SEO P0 keywords (no-code defi /
// defi site builder / web3 landing page builder) via Q1.
// ----------------------------------------------------------------------

const faqs: { q: string; a: string }[] = [
  {
    q: 'What is Liberfi?',
    a: 'Liberfi is a no-code defi site builder — the web3 landing page builder that ships a full trading stack (spot, perps, prediction) in ten minutes. It is a defi site builder for teams who would rather operate a market than build the plumbing.',
  },
  {
    q: 'Do I need smart-contract experience?',
    a: 'No. The core contracts are audited and pre-deployed. You configure parameters and sign once. No solidity, no rust.',
  },
  {
    q: 'What does "agent-native" mean in practice?',
    a: 'With the Skill installed, an agent can fork a template, configure fees and tokens, and deploy — end to end — given the right permissions. No wrapper code, deterministic JSON output.',
  },
  {
    q: 'Who owns the contracts, the brand, the users?',
    a: 'You do. Liberfi is the deploy layer and the upgrade path. Your subdomain, your contracts, your fees. 0.1% platform fee per trade is the only charge.',
  },
  {
    q: 'What chains are supported?',
    a: 'Solana mainnet today. Ethereum and BSC shipping Q2 · beta. Tron and Base on the near-term roadmap. Perps route through Hyperliquid from day one.',
  },
  {
    q: 'How do I get growth without an airdrop?',
    a: 'Trades pay. L1 / L2 / L3 referrals (30 / 10 / 5%) on every fill, on-chain, instant. Plus red-packet campaigns and mirror-trade signals.',
  },
];

export function HomeFAQs() {
  return (
    <Stack
      component="section"
      sx={{
        py: 14,
        borderTop: `1px solid ${V8.dividerSoft}`,
        bgcolor: 'background.default',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: secondaryFont,
              fontWeight: 800,
              fontSize: 'clamp(32px, 4vw, 48px)',
              lineHeight: 1.08,
              letterSpacing: '-.02em',
              margin: 0,
              color: '#fff',
            }}
          >
            <span className="grad-accent">Questions.</span>
          </h2>
        </div>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          {faqs.map((f) => (
            <FAQItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </Stack>
  );
}
