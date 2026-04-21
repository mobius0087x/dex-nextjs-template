'use client';

import Stack from '@mui/material/Stack';

import { secondaryFont } from 'src/theme/core/typography';

import { V8, StorybookIcon } from './_v8/primitives';
import { TrisurfaceCard } from './_v8/widgets';

// ----------------------------------------------------------------------
// V8 Three Surfaces — Storybook / SDK / Skill
// ----------------------------------------------------------------------

export function HomeThreeSurfaces() {
  return (
    <Stack component="section" sx={{ py: 14, borderTop: `1px solid ${V8.dividerSoft}`, bgcolor: 'background.default' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontFamily: secondaryFont, fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', lineHeight: 1.08, letterSpacing: '-.02em', margin: 0, color: '#fff' }}>
            One DEX. <span className="grad-accent">Three surfaces.</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          <TrisurfaceCard tag="Storybook" tagColor={V8.lime} title="No-code, browser-first." desc="Pick a template. Set fees. Deploy to a subdomain." cta="Open Storybook" cmd="storybook.liberfi.io" href="https://storybook.liberfi.io" icon={<StorybookIcon />} />
          <TrisurfaceCard tag="SDK · npm" tagColor={V8.cyan} title="Type-safe. Bring your own hosting." desc="Install @liberfi/sdk. Same contracts, your codebase." cta="Read the SDK docs" cmd="npm i @liberfi/sdk" hedge="shipping Q2 · beta" copyable />
          <TrisurfaceCard tag="Skill · agent" tagColor="#B58BFF" title="Prompt-first, agent-native." desc="liberfi-skill install dex. Your agent deploys and operates." cta="Install the skill" cmd="liberfi-skill install dex" hedge="shipping Q2 · beta" copyable />
        </div>
      </div>
    </Stack>
  );
}
