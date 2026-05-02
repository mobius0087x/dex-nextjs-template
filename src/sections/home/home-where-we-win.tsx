'use client';

import Stack from '@mui/material/Stack';

import { secondaryFont } from 'src/theme/core/typography';

import { V8 } from './_v8/primitives';
import { BrutalistPanel } from './_v8/widgets';

// ----------------------------------------------------------------------
// V8 Where We Win — 3 brutalist panels (agent-native / brand / trades)
// ----------------------------------------------------------------------

export function HomeWhereWeWin() {
  return (
    <Stack component="section" sx={{ py: 14, borderTop: `1px solid ${V8.dividerSoft}`, bgcolor: 'background.default' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontFamily: secondaryFont, fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', lineHeight: 1.08, letterSpacing: '-.02em', margin: 0, color: '#fff' }}>
            Three claims. <span className="grad-accent">No overlap.</span>
          </h2>
        </div>
        <div>
          <BrutalistPanel tone="lime" num={1} claim="Agent-native from day one." accent="Agent-native" context="Your DEX installs as a Skill. Deploy and route — with the permission boundaries you set." delayMs={0} />
          <BrutalistPanel tone="cyan" num={2} claim="You own the brand. We run the infra." accent="brand" context="Custom subdomain. Audited contracts. 0.1% platform fee — nothing else." delayMs={150} />
          <BrutalistPanel tone="violet" num={3} claim="Growth pays from trades, not grants." accent="trades" context="L1/L2/L3 referrals on every fill. No token emission. No airdrop lottery." delayMs={300} />
        </div>
      </div>
    </Stack>
  );
}
