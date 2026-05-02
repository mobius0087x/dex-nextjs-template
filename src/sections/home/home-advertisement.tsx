'use client';

import type { StackProps } from '@mui/material/Stack';

import Link from 'next/link';
import Stack from '@mui/material/Stack';

import { secondaryFont, primaryFont } from 'src/theme/core/typography';

import { V8, V8_URLS } from './_v8/primitives';
import { CloseVideoBackdrop } from './_v8/widgets';

// ----------------------------------------------------------------------
// V8 Close — "Your DEX, Live in Minutes" bookend (matching new Hero H1
// after the "Any surface" revert) + ready.mp4 backdrop. Replaces the
// legacy marketing HomeAdvertisement.
// ----------------------------------------------------------------------

export function HomeAdvertisement({ sx, ...other }: StackProps) {
  return (
    <Stack
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'background.default',
        borderTop: `1px solid ${V8.dividerSoft}`,
        pt: { xs: 14, md: '160px' },
        pb: { xs: 12, md: '120px' },
        ...sx,
      }}
      {...other}
    >
      <CloseVideoBackdrop src="/assets/video/ready.mp4" />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 1, textAlign: 'center', width: '100%', boxSizing: 'border-box' }}>
        <h2
          style={{
            fontFamily: secondaryFont,
            fontWeight: 800,
            fontSize: 'clamp(40px, 6vw, 72px)',
            lineHeight: 1.04,
            letterSpacing: '-.03em',
            margin: 0,
            color: '#fff',
          }}
        >
          <span className="grad-accent">Your DEX,</span>
          <br />
          Live in <span className="grad-accent">Minutes</span>
        </h2>
        <p
          style={{
            fontFamily: primaryFont,
            fontSize: 18,
            color: '#fff',
            lineHeight: 1.55,
            margin: '36px auto 0',
            maxWidth: 560,
            fontWeight: 600,
          }}
        >
          Free tier. No credit card. Live in 10 minutes.
        </p>
        <p
          style={{
            fontFamily: primaryFont,
            fontSize: 14,
            color: V8.fgSecondary,
            lineHeight: 1.65,
            margin: '12px auto 0',
            maxWidth: 520,
          }}
        >
          Dry deploy on devnet first. Verify hashes. Then ship.
        </p>
        <div style={{ marginTop: 36, display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <CloseBtn primary href={V8_URLS.dashboard}>Start Building Free</CloseBtn>
          <CloseBtn href={V8_URLS.dex}>Launch App</CloseBtn>
        </div>
        <div
          style={{
            marginTop: 96,
            fontFamily: 'var(--font-mono-stack, ui-monospace, Menlo, Consolas, monospace)',
            fontSize: 11,
            color: V8.fgSecondary,
            letterSpacing: '.08em',
          }}
        >
          · Powered by Liberfi ·
        </div>
      </div>
    </Stack>
  );
}

function CloseBtn({
  children,
  primary,
  href,
}: {
  children: React.ReactNode;
  primary?: boolean;
  href: string;
}) {
  const isExternal = /^https?:\/\//.test(href);
  const style: React.CSSProperties = {
    height: 52,
    padding: '0 32px',
    borderRadius: 9999,
    fontFamily: primaryFont,
    fontWeight: 700,
    fontSize: 15,
    cursor: 'pointer',
    background: primary ? V8.lime : 'transparent',
    color: primary ? '#000' : '#fff',
    boxShadow: primary ? `0 0 32px rgba(202,253,92,.22)` : 'none',
    whiteSpace: 'nowrap',
    borderWidth: primary ? 0 : 1,
    borderStyle: primary ? 'none' : 'solid',
    borderColor: primary ? 'transparent' : 'rgba(145,158,171,.28)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    transition: `background .16s ${V8.easeOutQuint}, color .16s ${V8.easeOutQuint}, border-color .16s ${V8.easeOutQuint}, box-shadow .16s ${V8.easeOutQuint}`,
  };
  const onMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!primary) {
      e.currentTarget.style.borderColor = 'rgba(202,253,92,.5)';
      e.currentTarget.style.color = V8.lime;
    } else {
      e.currentTarget.style.boxShadow = `0 0 40px rgba(202,253,92,.4)`;
    }
  };
  const onMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!primary) {
      e.currentTarget.style.borderColor = 'rgba(145,158,171,.28)';
      e.currentTarget.style.color = '#fff';
    } else {
      e.currentTarget.style.boxShadow = `0 0 32px rgba(202,253,92,.22)`;
    }
  };
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={style} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} style={style} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      {children}
    </Link>
  );
}
