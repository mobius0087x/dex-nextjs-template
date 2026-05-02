'use client';

import type { StackProps } from '@mui/material/Stack';

import Link from 'next/link';

import Stack from '@mui/material/Stack';

import { primaryFont, secondaryFont } from 'src/theme/core/typography';

import { SurfaceSwitcher, HeroVideoBackdrop } from './_v8/widgets';
import { V8, V8_URLS, ArrowRightIcon, ExternalLinkIcon } from './_v8/primitives';

// ----------------------------------------------------------------------
// V8 Hero — "Your DEX, Live in Minutes" (reverted from the "Any surface"
// positioning after internal review flagged semantic overlap with the
// Microsoft Surface product line). A-v won the preview review, so the
// production Hero now ships the vertical continuous layout directly.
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
        <HeroHeadline />
        <div
          style={{
            marginTop: 40,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            columnGap: 48,
            rowGap: 32,
          }}
        >
          <div style={{ flex: '1 1 520px', minWidth: 0 }}>
            <HeroBody />
          </div>
          <div style={{ flex: '0 1 auto' }}>
            <SurfaceSwitcher />
          </div>
        </div>
      </div>
    </Stack>
  );
}

function HeroHeadline() {
  return (
    <h1
      style={{
        fontFamily: secondaryFont,
        fontWeight: 800,
        fontSize: 'clamp(56px, 10vw, 112px)',
        lineHeight: 1.04,
        letterSpacing: '-.035em',
        margin: 0,
        color: '#fff',
      }}
    >
      <span className="grad-accent">Your DEX,</span>
      <br />
      Live in <span className="grad-accent">Minutes</span>
    </h1>
  );
}

// ----------------------------------------------------------------------
// Locked production layout — vertical flow from subhead into CTA row,
// matching the selected A-v preview.
// ----------------------------------------------------------------------

function HeroBody() {
  return (
    <>
      <p
        style={{
          fontFamily: primaryFont,
          fontSize: 19,
          color: V8.fgSecondary,
          lineHeight: 1.6,
          margin: 0,
          maxWidth: 620,
        }}
      >
        Launch a DEX from the web, a CLI, or an agent.
      </p>
      <div style={{ display: 'flex', gap: 10, marginTop: 32, flexWrap: 'wrap' }}>
        <HeroBtn primary href={V8_URLS.dashboard}>Start Building Free</HeroBtn>
        <HeroBtn href={V8_URLS.dex}>Launch App</HeroBtn>
      </div>
    </>
  );
}

// ----------------------------------------------------------------------
// HeroBtn — shared button for all 3 hero variants. Internal routes use
// next/link + ArrowRightIcon; external links use <a> + ExternalLinkIcon.
// Icons render after the text (endIcon pattern).
// ----------------------------------------------------------------------

function HeroBtn({
  children,
  primary,
  href,
}: {
  children: React.ReactNode;
  primary?: boolean;
  href: string;
}) {
  const isExternal = /^https?:\/\//.test(href);
  const icon = isExternal ? <ExternalLinkIcon /> : <ArrowRightIcon size={14} />;
  const style: React.CSSProperties = {
    height: 52,
    padding: '0 28px',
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
    gap: 10,
    textDecoration: 'none',
    transition: `background .16s ${V8.easeOutQuint}, color .16s ${V8.easeOutQuint}, border-color .16s ${V8.easeOutQuint}`,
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
  const content = (
    <>
      <span>{children}</span>
      <span style={{ display: 'inline-flex', opacity: 0.9 }}>{icon}</span>
    </>
  );
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={style} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} style={style} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      {content}
    </Link>
  );
}
