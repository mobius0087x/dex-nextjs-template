'use client';

import Stack from '@mui/material/Stack';

import { secondaryFont, primaryFont } from 'src/theme/core/typography';

import { V8, DotStrip } from './_v8/primitives';
import { TaskPipelineViz, GrowCascadeViz } from './_v8/widgets';

// ----------------------------------------------------------------------
// V8 Task Engine — "Growth that executes." with Task pipeline + referral cascade.
// Replaces the legacy HomeGrowth 4-card grid. Keeps prod's 4 growth mechanics
// (referral / red-packet / buyback / signals) as mono attribute strips so the
// narrative depth ≥ prod while the signature cascade viz anchors the section.
// ----------------------------------------------------------------------

export function HomeTaskEngine() {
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
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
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
            Growth that <span className="grad-accent">executes.</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 72, alignItems: 'center' }}>
          <div>
            <p
              style={{
                fontFamily: primaryFont,
                fontSize: 16,
                color: V8.fgSecondary,
                lineHeight: 1.6,
                margin: '0 0 18px',
                maxWidth: 440,
              }}
            >
              Tasks resolve an on-chain condition — a swap, a deposit, a hold. Not a “follow on Twitter” quest. Referrals pay out per trade, on-chain, instant.
            </p>
            <TaskPipelineViz />
            <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <DotStrip items={['task engine', 'on-chain conditions', 'per-task atom']} />
              <DotStrip items={['red-packet campaigns', 'token buyback', 'trading signals']} />
            </div>
          </div>
          <GrowCascadeViz />
        </div>
      </div>
    </Stack>
  );
}
