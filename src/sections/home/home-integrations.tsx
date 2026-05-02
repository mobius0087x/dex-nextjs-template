'use client';

import Stack from '@mui/material/Stack';

import { secondaryFont, primaryFont } from 'src/theme/core/typography';

import { V8 } from './_v8/primitives';
import { IntegrationStrip } from './_v8/widgets';

// ----------------------------------------------------------------------
// V8 Integrations — "Every chain. One stack." chain + partner logo strip.
// Replaces legacy HomeIntegrations (which was actually a "Grow Faster with
// Data-Driven Insights" dashboard panel — redundant with V8 TaskEngine).
// ----------------------------------------------------------------------

export function HomeIntegrations() {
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
              margin: '0 auto',
              maxWidth: 800,
              color: '#fff',
            }}
          >
            Every chain. <span className="grad-accent">One stack.</span>
          </h2>
          <p
            style={{
              fontFamily: primaryFont,
              fontSize: 15,
              color: V8.fgSecondary,
              margin: '16px auto 0',
              maxWidth: 560,
              lineHeight: 1.6,
            }}
          >
            Liberfi routes spot through aggregators, perps through Hyperliquid, and prediction markets through UMA oracles. Same contracts, same skill, every market.
          </p>
        </div>
        <IntegrationStrip />
      </div>
    </Stack>
  );
}
