'use client';

import type { StackProps } from '@mui/material/Stack';

import Stack from '@mui/material/Stack';

import { secondaryFont, primaryFont } from 'src/theme/core/typography';

import { V8 } from './_v8/primitives';
import { SurfaceSwitcher, HeroVideoBackdrop } from './_v8/widgets';

// ----------------------------------------------------------------------
// V8 Hero — Build DeFi. Any surface. + top.mp4 backdrop + surface switcher
// ----------------------------------------------------------------------

export function HomeHero({ sx, ...other }: StackProps) {
  return (
    <Stack
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'background.default',
        pt: { xs: 16, md: '180px' },
        pb: { xs: 12, md: '120px' },
        ...sx,
      }}
      {...other}
    >
      <HeroVideoBackdrop src="/assets/video/top.mp4" />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 1, width: '100%', boxSizing: 'border-box' }}>
        <h1
          style={{
            fontFamily: secondaryFont,
            fontWeight: 800,
            fontSize: 'clamp(56px, 10vw, 112px)',
            lineHeight: 1,
            letterSpacing: '-.035em',
            margin: 0,
            color: '#fff',
          }}
        >
          Build DeFi.
          <br />
          <span className="grad-accent" style={{ fontStyle: 'italic' }}>Any surface.</span>
        </h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, marginTop: 56, alignItems: 'end' }}>
          <p
            style={{
              fontFamily: primaryFont,
              fontSize: 18,
              color: V8.fgSecondary,
              lineHeight: 1.6,
              margin: 0,
              maxWidth: 560,
            }}
          >
            Launch a DEX from the web, an SDK, or an agent.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <HeroBtn primary>Start Building Free</HeroBtn>
            <HeroBtn>Launch App</HeroBtn>
          </div>
        </div>
        <SurfaceSwitcher />
      </div>
    </Stack>
  );
}

function HeroBtn({ children, primary }: { children: React.ReactNode; primary?: boolean }) {
  return (
    <button
      type="button"
      style={{
        height: 52,
        padding: '0 32px',
        borderRadius: 9999,
        fontFamily: primaryFont,
        fontWeight: 700,
        fontSize: 15,
        cursor: 'pointer',
        border: 0,
        background: primary ? V8.lime : 'transparent',
        color: primary ? '#000' : '#fff',
        boxShadow: primary ? `0 0 32px rgba(202,253,92,.22)` : 'none',
        whiteSpace: 'nowrap',
        borderWidth: primary ? 0 : 1,
        borderStyle: primary ? 'none' : 'solid',
        borderColor: primary ? 'transparent' : 'rgba(145,158,171,.28)',
      }}
    >
      {children}
    </button>
  );
}
