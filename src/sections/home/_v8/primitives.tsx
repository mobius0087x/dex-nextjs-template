'use client';

import { useRef, useState, useEffect } from 'react';

import { monoFont } from 'src/theme/core/typography';

// ----------------------------------------------------------------------
// useReducedMotion — honors `prefers-reduced-motion: reduce`
// ----------------------------------------------------------------------

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

// ----------------------------------------------------------------------
// useInView — once-only IntersectionObserver hook
// ----------------------------------------------------------------------

export function useInView<T extends Element = HTMLDivElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '-100px 0px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen] as const;
}

// ----------------------------------------------------------------------
// CountUp — number tick-up, ease-out cubic, reduced-motion aware
// ----------------------------------------------------------------------

type CountUpProps = {
  to: number;
  run: boolean;
  delay?: number;
  duration?: number;
};

export function CountUp({ to, run, delay = 0, duration = 700 }: CountUpProps) {
  const [n, setN] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!run) return undefined;
    if (reduced) {
      setN(to);
      return undefined;
    }
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const t = Math.min(Math.max(now - start, 0) / duration, 1);
      const eased = 1 - (1 - t) ** 3;
      setN(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, delay, duration, reduced]);
  return <>{n}</>;
}

// ----------------------------------------------------------------------
// DotStrip — `· item · item · item ·` mono attribute strip
// ----------------------------------------------------------------------

export function DotStrip({ items }: { items: string[] }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        flexWrap: 'wrap',
        fontFamily: monoFont,
        fontSize: 12,
        letterSpacing: '.06em',
        color: 'var(--palette-text-secondary)',
      }}
    >
      {items.map((it, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <span key={i} style={{ display: 'contents' }}>
          <span style={{ color: 'rgba(145,158,171,.45)' }}>·</span>
          <span>{it}</span>
        </span>
      ))}
      <span style={{ color: 'rgba(145,158,171,.45)' }}>·</span>
    </span>
  );
}

// ----------------------------------------------------------------------
// CopyButton — clipboard write with checkmark feedback
// ----------------------------------------------------------------------

function CopyIcon({ copied }: { copied: boolean }) {
  if (copied) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function CopyButton({ text, title = 'copy' }: { text: string; title?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard blocked */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      title={title}
      aria-label={title}
      style={{
        border: 0,
        cursor: 'pointer',
        background: 'transparent',
        color: copied ? '#CAFD5C' : 'var(--palette-text-secondary)',
        padding: '6px 8px',
        borderRadius: 8,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        fontFamily: monoFont,
        fontSize: 10,
        letterSpacing: '.1em',
        textTransform: 'uppercase',
        transition: 'color .16s var(--ease-out, cubic-bezier(0,0,.2,1)), background .16s var(--ease-out, cubic-bezier(0,0,.2,1))',
      }}
      onMouseEnter={(e) => {
        if (!copied) e.currentTarget.style.background = 'rgba(145,158,171,.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent';
      }}
    >
      <CopyIcon copied={copied} />
      <span>{copied ? 'copied' : 'copy'}</span>
    </button>
  );
}

// ----------------------------------------------------------------------
// StorybookIcon + ExternalLinkIcon — link affordances
// ----------------------------------------------------------------------

export function StorybookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

export function ExternalLinkIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ----------------------------------------------------------------------
// Shared style helpers — CSS vars / colors / easing as constants
// ----------------------------------------------------------------------

export const V8 = {
  fgSecondary: '#919EAB',
  divider: 'rgba(145,158,171,.20)',
  dividerSoft: 'rgba(145,158,171,.12)',
  lime: '#CAFD5C',
  cyan: '#00B8D9',
  violet: '#8E33FF',
  amber: '#FFAB00',
  success: '#22C55E',
  easeOutQuint: 'cubic-bezier(.22, 1, .36, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
} as const;

// Destinations for V8 CTAs — internal paths (start with '/') and external
// URLs coexist here so copy stays one-place-auditable. Consumers decide
// client-side routing vs target=_blank based on the leading '/'.
// Aligned with main branch convention: Start Building Free → /dashboard,
// Launch App → dex.liberfi.io.
export const V8_URLS = {
  dashboard: '/dashboard',                                         // internal — Next.js client route
  dex:       'https://dex.liberfi.io',                             // external — trading app
  storybook: 'https://storybook.liberfi.io',                       // external — no-code builder
  github:    'https://github.com/liberfi-io',                      // external — org
  cli:       'https://www.npmjs.com/package/@liberfi.io/cli',      // external — npm package
  skills:    'https://github.com/liberfi-io/liberfi-skills',       // external — Skill repo
} as const;

// ----------------------------------------------------------------------
// RealTxnBadge — lime pill badge for "this is a real on-chain txn"
// ----------------------------------------------------------------------

export function RealTxnBadge() {
  return (
    <span
      style={{
        fontFamily: monoFont,
        fontSize: 9,
        letterSpacing: '.14em',
        color: '#CAFD5C',
        padding: '2px 6px',
        borderRadius: 9999,
        border: '1px solid rgba(202,253,92,.5)',
        whiteSpace: 'nowrap',
      }}
    >
      ● REAL TXN
    </span>
  );
}
