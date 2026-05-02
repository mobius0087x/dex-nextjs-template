'use client';

import { useRef, useState, useEffect, Fragment } from 'react';

import { CONFIG } from 'src/config-global';

import { monoFont, secondaryFont, primaryFont } from 'src/theme/core/typography';

import {
  V8,
  V8_URLS,
  CountUp,
  useInView,
  useReducedMotion,
  CopyButton,
  StorybookIcon,
  ExternalLinkIcon,
} from './primitives';

// ----------------------------------------------------------------------
// SurfaceSwitcher — Hero's 3-pill auto-rotate (6s/pill) with per-pill cmd
// ----------------------------------------------------------------------

type Surface = {
  key: string;
  label: string;
  cmd: string;
  hedge?: string | null;
  copyable?: boolean;
  href?: string | null;
};

export function SurfaceSwitcher() {
  const surfaces: Surface[] = [
    { key: 'web',   label: 'Storybook',     cmd: 'storybook.liberfi.io',        hedge: null,                 copyable: false, href: V8_URLS.storybook },
    { key: 'cli',   label: 'CLI · npm',     cmd: 'npm i @liberfi.io/cli',       hedge: null,                 copyable: true,  href: V8_URLS.cli },
    { key: 'skill', label: 'Skill · agent', cmd: 'liberfi-skill install dex',   hedge: 'shipping Q2 · beta', copyable: true,  href: V8_URLS.skills },
  ];
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => setI((x) => (x + 1) % surfaces.length), 6000);
    return () => clearInterval(id);
  }, [reduced, surfaces.length]);
  const current = surfaces[i];
  return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:32}}>
      <div style={{display:'flex',alignItems:'center',gap:14,fontFamily:monoFont,fontSize:19,fontWeight:500,color:V8.fgSecondary,minHeight:32,flexWrap:'wrap',justifyContent:'flex-end'}}>
        {current.href && !current.copyable ? (
          // Pure link surface (Storybook)
          <a
            href={current.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{display:'inline-flex',alignItems:'center',gap:8,color:'#fff',textDecoration:'none',padding:'4px 2px',transition:`color .16s ${V8.easeOutQuint}`}}
            onMouseEnter={(e) => { e.currentTarget.style.color = V8.lime; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#fff'; }}
          >
            <StorybookIcon />
            <span style={{fontVariantNumeric:'tabular-nums'}}>{current.cmd}</span>
            <ExternalLinkIcon />
          </a>
        ) : (
          // Copyable surface: $ prompt + cmd text + blinking cursor
          <span style={{color:'#fff',fontVariantNumeric:'tabular-nums',display:'inline-flex',alignItems:'baseline'}}>
            <span style={{color:V8.lime,marginRight:10,fontWeight:700}}>$</span>
            <span>{current.cmd}</span>
            <span className="v8-cursor" aria-hidden="true" />
          </span>
        )}
        {current.hedge && (
          <span style={{fontSize:10,color:V8.amber,padding:'2px 6px',borderRadius:9999,border:`1px solid rgba(255,171,0,.4)`,letterSpacing:'.12em',textTransform:'uppercase',whiteSpace:'nowrap'}}>{current.hedge}</span>
        )}
        {current.copyable && <CopyButton text={current.cmd} title={`copy: ${current.cmd}`} />}
        {current.href && current.copyable && (
          <a
            href={current.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`open ${current.href}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: V8.fgSecondary,
              textDecoration: 'none',
              padding: '6px 8px',
              borderRadius: 8,
              fontFamily: monoFont,
              fontSize: 10,
              letterSpacing: '.1em',
              textTransform: 'uppercase',
              transition: `color .16s ${V8.easeOutQuint}, background .16s ${V8.easeOutQuint}`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = V8.lime;
              e.currentTarget.style.background = 'rgba(145,158,171,.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = V8.fgSecondary;
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <ExternalLinkIcon />
            <span>open</span>
          </a>
        )}
      </div>
      <div style={{display:'inline-flex',padding:4,background:'#0B0B0B',border:`1px solid ${V8.divider}`,borderRadius:9999,gap:2}}>
        {surfaces.map((s, idx) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setI(idx)}
            style={{
              border: 0,
              cursor: 'pointer',
              fontFamily: monoFont,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '.12em',
              padding: '14px 26px',
              borderRadius: 9999,
              whiteSpace: 'nowrap',
              background: idx === i ? V8.lime : 'transparent',
              color: idx === i ? '#000' : V8.fgSecondary,
              textTransform: 'uppercase',
              boxShadow: idx === i ? '0 0 24px rgba(202,253,92,.28)' : 'none',
              transition: `background .24s ${V8.easeOutQuint}, color .24s ${V8.easeOutQuint}, box-shadow .24s ${V8.easeOutQuint}`,
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// HeroVideoBackdrop — full-bleed video with bottom fade
// ----------------------------------------------------------------------

export function HeroVideoBackdrop({ src, opacity = 0.9 }: { src: string; opacity?: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduced) {
      v.pause();
      v.currentTime = 0;
    } else {
      v.play().catch(() => {});
    }
  }, [reduced]);
  return (
    <div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden'}}>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity}}
      >
        <source src={`${CONFIG.site.basePath}${src}`} type="video/mp4" />
      </video>
      <div style={{position:'absolute',left:0,right:0,bottom:0,height:240,background:'linear-gradient(180deg, transparent 0%, #000 100%)'}}/>
    </div>
  );
}

export function CloseVideoBackdrop({ src, opacity = 0.75 }: { src: string; opacity?: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduced) {
      v.pause();
      v.currentTime = 0;
    } else {
      v.play().catch(() => {});
    }
  }, [reduced]);
  return (
    <div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden'}}>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity}}
      >
        <source src={`${CONFIG.site.basePath}${src}`} type="video/mp4" />
      </video>
      <div style={{position:'absolute',left:0,right:0,top:0,height:180,background:'linear-gradient(180deg, #000 0%, transparent 100%)'}}/>
    </div>
  );
}

// ----------------------------------------------------------------------
// AgentSessionLog — typewriter + staggered rows + blinking cursor
// ----------------------------------------------------------------------

type AgentRow = { pre: string; body: string; tone?: 'success' | 'signal' };

export function AgentSessionLog() {
  const [ref, seen] = useInView<HTMLDivElement>(0.25);
  const reduced = useReducedMotion();
  const lines: AgentRow[] = [
    { pre: 'task',     body: 'deploy a perps DEX for LBFI token' },
    { pre: 'plan',     body: "liberfi.deploy({ template: 'perps-terminal', ... })" },
    { pre: 'policy',   body: 'allow  ·  fee cap 0.1%  ·  chain solana', tone: 'success' },
    { pre: 'contract', body: '0x7fa5…c1e2  ✓ matches registry',         tone: 'success' },
    { pre: 'signed',   body: '5bxK… · block 42 · 2.3s',                 tone: 'signal'  },
    { pre: 'live',     body: 'lbfi.solana.liberfi.app',                 tone: 'signal'  },
  ];
  const [typed, setTyped] = useState('');
  useEffect(() => {
    if (!seen) return undefined;
    if (reduced) {
      setTyped(lines[0].body);
      return undefined;
    }
    const full = lines[0].body;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, reduced]);
  const typeDone = typed.length >= lines[0].body.length;
  return (
    <div
      ref={ref}
      style={{
        border: `1px solid ${V8.divider}`,
        borderRadius: 14,
        background: '#050505',
        overflow: 'hidden',
        fontFamily: monoFont,
        fontSize: 12.5,
        lineHeight: 1.75,
      }}
    >
      <div style={{padding:'12px 18px',borderBottom:`1px solid ${V8.dividerSoft}`,display:'flex',justifyContent:'space-between',color:V8.fgSecondary,fontSize:10,letterSpacing:'.14em',textTransform:'uppercase'}}>
        <span>Simulated session · shipping Q2 2026</span>
        <span style={{color:V8.success}}>● PREVIEW</span>
      </div>
      <div style={{padding:'20px 18px',display:'flex',flexDirection:'column',gap:8}}>
        {lines.map((ln, idx) => {
          const isRow0 = idx === 0;
          const rowSeen = isRow0 ? seen : seen && typeDone;
          const staggerBase = typeDone ? 0 : 600;
          const delay = isRow0 ? 0 : staggerBase + (idx - 1) * 280;
          const toneColor = ln.tone === 'success' ? V8.success : ln.tone === 'signal' ? V8.lime : '#fff';
          return (
            <div
              key={ln.pre}
              style={{
                display: 'flex',
                gap: 10,
                alignItems: 'baseline',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                opacity: rowSeen ? 1 : 0,
                transform: rowSeen ? 'translateX(0)' : 'translateX(-6px)',
                transition: `opacity .4s ${V8.easeOut} ${delay}ms, transform .4s ${V8.easeOut} ${delay}ms`,
              }}
            >
              <span style={{color:V8.lime}}>▸</span>
              <span style={{color:V8.fgSecondary,textTransform:'uppercase',fontSize:10,letterSpacing:'.14em',width:74,display:'inline-block'}}>{ln.pre}</span>
              <span style={{color:toneColor}}>{isRow0 ? typed : ln.body}</span>
            </div>
          );
        })}
        <div style={{display:'flex',gap:10,alignItems:'baseline',opacity:seen&&typeDone?1:0,transition:'opacity .3s 2400ms'}}>
          <span style={{color:V8.lime}}>▸</span>
          <span className="v8-cursor" style={{width:9,height:15,background:V8.lime,display:'inline-block',marginLeft:82}}/>
        </div>
      </div>
      <style>{`
        .v8-cursor { animation: v8-cursor-blink 1s steps(2) infinite; }
        @media (prefers-reduced-motion: reduce) { .v8-cursor { animation: none !important; } }
        @keyframes v8-cursor-blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }
      `}</style>
    </div>
  );
}

// ----------------------------------------------------------------------
// BrutalistPanel — Where We Win 3-panel brutalist row
// ----------------------------------------------------------------------

const BRUTAL_GRADIENTS: Record<string, string> = {
  lime:   'linear-gradient(to right, #FFFFFF 0%, #CAFC60 100%)',
  cyan:   'linear-gradient(to right, #FFFFFF 0%, #00B8D9 100%)',
  violet: 'linear-gradient(to right, #FFFFFF 0%, #8E33FF 100%)',
};

type BrutalistPanelProps = {
  num: number;
  claim: string;
  accent?: string;
  context: string;
  delayMs?: number;
  tone?: 'lime' | 'cyan' | 'violet';
};

export function BrutalistPanel({ num, claim, accent, context, delayMs = 0, tone = 'lime' }: BrutalistPanelProps) {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  const [pre, post] = accent ? claim.split(accent) : [claim, ''];
  const grad = BRUTAL_GRADIENTS[tone];
  const gradStyle: React.CSSProperties = {
    background: grad,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    color: 'transparent',
    paddingRight: '0.12em',
    marginRight: '-0.12em',
  };
  return (
    <div
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 3fr',
        gap: 64,
        alignItems: 'center',
        padding: '56px 0 64px',
        borderTop: num > 1 ? `1px solid ${V8.dividerSoft}` : 'none',
        opacity: seen ? 1 : 0,
        transform: seen ? 'translateY(0)' : 'translateY(12px)',
        transition: `opacity .55s ${V8.easeOutQuint} ${delayMs}ms, transform .55s ${V8.easeOutQuint} ${delayMs}ms`,
      }}
    >
      <div style={{ ...gradStyle, fontFamily: secondaryFont, fontWeight: 800, fontStyle: 'italic', fontSize: '6.5rem', lineHeight: 1, letterSpacing: '-.04em', fontVariantNumeric: 'tabular-nums' }}>
        {String(num).padStart(2, '0')}
      </div>
      <div>
        <h3 style={{ fontFamily: secondaryFont, fontWeight: 800, fontSize: 40, lineHeight: 1.1, letterSpacing: '-.02em', margin: 0 }}>
          {pre}
          {accent && <span style={{ ...gradStyle, fontStyle: 'italic' }}>{accent}</span>}
          {post}
        </h3>
        <div style={{ marginTop: 14, fontFamily: monoFont, fontSize: 12, color: V8.fgSecondary, letterSpacing: '.04em', lineHeight: 1.6 }}>
          {context}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// TrisurfaceCard — Three Surfaces card with mouse-follow glow
// ----------------------------------------------------------------------

type TrisurfaceCardProps = {
  tag: string;
  tagColor?: string;
  title: string;
  desc: string;
  cta: string;
  cmd: string;
  hedge?: string | null;
  copyable?: boolean;
  href?: string | null;
  icon?: React.ReactNode;
};

export function TrisurfaceCard({ tag, tagColor, title, desc, cta, cmd, hedge, copyable, href, icon }: TrisurfaceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const ctaStyle: React.CSSProperties = { fontFamily: monoFont, fontSize: 12, color: V8.lime, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className="v8-tris-card"
      style={{
        padding: 24,
        border: `1px solid ${V8.divider}`,
        borderRadius: 16,
        background: 'linear-gradient(180deg,#131411 0%,#0B0B0B 100%)',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        minHeight: 220,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
      }}
    >
      <div
        aria-hidden="true"
        className="v8-tris-glow"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0,
          background: `radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(202,253,92,.09), transparent 65%)`,
          transition: `opacity .3s ${V8.easeOut}`,
        }}
      />
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
        <div style={{ fontFamily: monoFont, fontSize: 10, letterSpacing: '.14em', color: tagColor || V8.fgSecondary, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>● {tag}</span>
          {icon && <span style={{ display: 'inline-flex', color: tagColor || 'inherit' }}>{icon}</span>}
        </div>
        <h3 style={{ fontFamily: secondaryFont, fontWeight: 700, fontSize: 24, margin: 0, letterSpacing: '-.01em' }}>{title}</h3>
        <p style={{ fontFamily: primaryFont, fontSize: 14, color: V8.fgSecondary, lineHeight: 1.55, margin: 0, flex: 1 }}>{desc}</p>
        {href && !copyable ? (
          // Pure link cmd (Storybook pattern)
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ padding: '10px 12px', background: '#000', border: `1px solid ${V8.dividerSoft}`, borderRadius: 8, fontFamily: monoFont, fontSize: 11, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, textDecoration: 'none', transition: `border-color .16s ${V8.easeOutQuint}` }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(202,253,92,.5)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = V8.dividerSoft; }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
              {icon && <span style={{ color: tagColor || V8.lime, flexShrink: 0 }}>{icon}</span>}
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', fontVariantNumeric: 'tabular-nums' }}>{cmd}</span>
            </span>
            <span style={{ color: V8.fgSecondary, display: 'inline-flex' }}><ExternalLinkIcon /></span>
          </a>
        ) : (
          // Copy-able cmd with optional beta hedge. Works with or without separate CTA href.
          <div style={{ padding: '10px 12px', background: '#000', border: `1px solid ${V8.dividerSoft}`, borderRadius: 8, fontFamily: monoFont, fontSize: 11, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, fontVariantNumeric: 'tabular-nums' }}>
              {copyable && <span style={{ color: V8.lime, marginRight: 4 }}>$</span>}
              {cmd}
            </span>
            {hedge && <span style={{ fontSize: 9, color: V8.amber, padding: '1px 6px', borderRadius: 9999, border: `1px solid rgba(255,171,0,.4)`, letterSpacing: '.12em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>beta</span>}
            {copyable && <CopyButton text={cmd} title={`copy: ${cmd}`} />}
          </div>
        )}
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" style={ctaStyle}>{cta} →</a>
        ) : (
          <div style={ctaStyle}>{cta} →</div>
        )}
      </div>
      <style>{`
        .v8-tris-card:hover .v8-tris-glow { opacity: 1; }
        @media (prefers-reduced-motion: reduce) { .v8-tris-glow { display: none; } }
      `}</style>
    </div>
  );
}

// ----------------------------------------------------------------------
// FAQItem — minimal single-line accordion row. `+` → `×` (lime) on expand.
// ----------------------------------------------------------------------

export function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${V8.dividerSoft}` }}>
      <button
        type="button"
        onClick={() => setOpen((x) => !x)}
        aria-expanded={open}
        style={{
          width: '100%',
          padding: '22px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          background: 'transparent',
          border: 0,
          cursor: 'pointer',
          textAlign: 'left',
          fontFamily: secondaryFont,
          fontWeight: 700,
          fontSize: 20,
          color: '#fff',
          letterSpacing: '-.01em',
        }}
      >
        <span>{q}</span>
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 20,
            color: open ? V8.lime : V8.fgSecondary,
            transform: open ? 'rotate(45deg)' : 'rotate(0)',
            transition: `transform .2s ${V8.easeOut}, color .2s ${V8.easeOut}`,
          }}
        >
          +
        </span>
      </button>
      <div
        style={{
          overflow: 'hidden',
          maxHeight: open ? 280 : 0,
          transition: `max-height .28s ${V8.easeOut}`,
        }}
      >
        <div
          style={{
            padding: '0 0 22px',
            fontFamily: primaryFont,
            fontSize: 15,
            color: V8.fgSecondary,
            lineHeight: 1.65,
            maxWidth: 680,
          }}
        >
          {a}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// IntegrationStrip — chains + partners two-row logo strip with "soon" flag
// ----------------------------------------------------------------------

type IntegrationItem = { name: string; src: string; soon?: boolean };

function IntegrationCell({ name, src, mono, soon }: IntegrationItem & { mono?: boolean }) {
  const fullSrc = `${CONFIG.site.basePath}${src}`;
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        fontFamily: mono ? monoFont : secondaryFont,
        fontSize: mono ? 13 : 17,
        fontWeight: mono ? 500 : 700,
        color: V8.fgSecondary,
        opacity: soon ? 0.45 : 0.6,
        letterSpacing: mono ? '.08em' : '-.01em',
        padding: '8px 14px',
        cursor: 'default',
        transition: `opacity .2s ${V8.easeOut}, color .2s ${V8.easeOut}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = '1';
        e.currentTarget.style.color = '#fff';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = soon ? '0.45' : '0.6';
        e.currentTarget.style.color = V8.fgSecondary;
      }}
    >
      <img
        src={fullSrc}
        alt=""
        height={24}
        style={{
          display: 'block',
          flexShrink: 0,
          height: 24, // locked — partners and chains render the same height; wordmarks keep aspect via width:auto
          width: 'auto',
          maxWidth: 120,
          filter: soon ? 'grayscale(.4)' : 'none',
        }}
      />
      <span>{name}</span>
      {soon && (
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 9,
            color: V8.amber,
            padding: '1px 6px',
            borderRadius: 9999,
            border: `1px solid rgba(255,171,0,.4)`,
            letterSpacing: '.12em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          soon
        </span>
      )}
    </div>
  );
}

export function IntegrationStrip() {
  const chains: IntegrationItem[] = [
    { name: 'Solana',   src: '/assets/integrations/chain-sol.svg' },
    { name: 'Ethereum', src: '/assets/integrations/chain-eth.svg' },
    { name: 'BSC',      src: '/assets/integrations/chain-bnb.svg' },
    { name: 'Tron',     src: '/assets/integrations/chain-trx.svg',  soon: true },
    { name: 'Base',     src: '/assets/integrations/chain-base.svg', soon: true },
  ];
  const partners: IntegrationItem[] = [
    { name: 'Hyperliquid', src: '/assets/integrations/partner-hl.svg' },
    { name: 'Jupiter',     src: '/assets/integrations/partner-jup.svg' },
    { name: 'Polymarket',  src: '/assets/integrations/partner-poly.svg' },
    { name: 'Kalshi',      src: '/assets/integrations/partner-kalshi.svg' },
    { name: 'UMA',         src: '/assets/integrations/partner-uma.svg' },
  ];
  const Row = ({ label, items, mono }: { label: string; items: IntegrationItem[]; mono?: boolean }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <span
        style={{
          fontFamily: monoFont,
          fontSize: 10,
          letterSpacing: '.14em',
          color: V8.fgSecondary,
          textTransform: 'uppercase',
          minWidth: 72,
        }}
      >
        {label}
      </span>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
        {items.map((it) => (
          <IntegrationCell key={it.name} mono={mono} {...it} />
        ))}
      </div>
    </div>
  );
  return (
    <div
      style={{
        border: `1px solid ${V8.dividerSoft}`,
        borderRadius: 16,
        padding: '24px 32px',
        background: '#050505',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <Row label="Chains" items={chains} />
      <div style={{ height: 1, background: 'rgba(145,158,171,.08)' }} />
      <Row label="Partners" items={partners} mono />
    </div>
  );
}

// ----------------------------------------------------------------------
// TaskPipelineViz — 3-station atom: Define -> Execute -> Verify
// ----------------------------------------------------------------------

export function TaskPipelineViz() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  const stations = [
    { label: 'Define',  sub: 'on-chain condition' },
    { label: 'Execute', sub: 'user or agent fills' },
    { label: 'Verify',  sub: 'pay on confirmation' },
  ];
  return (
    <div ref={ref} style={{ border: `1px solid ${V8.dividerSoft}`, borderRadius: 12, padding: '18px 20px', background: '#050505', marginBottom: 18 }}>
      <div style={{ fontFamily: monoFont, fontSize: 10, letterSpacing: '.14em', color: V8.fgSecondary, textTransform: 'uppercase', marginBottom: 14 }}>
        Task pipeline · per-task atom
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr auto 1fr', alignItems: 'center', gap: 12 }}>
        {stations.map((s, i) => (
          <Fragment key={s.label}>
            <div
              style={{
                textAlign: 'center',
                opacity: seen ? 1 : 0,
                transform: seen ? 'translateY(0)' : 'translateY(8px)',
                transition: `opacity .4s ${V8.easeOutQuint} ${i * 140}ms, transform .4s ${V8.easeOutQuint} ${i * 140}ms`,
              }}
            >
              <div style={{ fontFamily: secondaryFont, fontWeight: 700, fontSize: 18, letterSpacing: '-.01em', color: '#fff' }}>{s.label}</div>
              <div style={{ fontFamily: monoFont, fontSize: 10, color: V8.fgSecondary, marginTop: 4, letterSpacing: '.04em' }}>{s.sub}</div>
            </div>
            {i < stations.length - 1 && <div style={{ width: 32, height: 1, background: 'rgba(145,158,171,.28)' }} />}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// GrowCascadeViz — L1/L2/L3 referral cascade with CountUp + signal sweep
// ----------------------------------------------------------------------

export function GrowCascadeViz() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  const levels = [
    { tag: 'L1', pct: 30, note: 'direct' },
    { tag: 'L2', pct: 10, note: '1 hop' },
    { tag: 'L3', pct: 5,  note: '2 hops' },
  ];
  return (
    <div ref={ref} style={{ border: `1px solid ${V8.divider}`, borderRadius: 16, padding: 24, background: '#050505', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: monoFont, fontSize: 10, letterSpacing: '.14em', color: V8.fgSecondary, textTransform: 'uppercase', marginBottom: 20 }}>
        <span>Referral payout · per trade</span>
        <span>On-chain · instant</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        {levels.map((lvl, i) => (
          <Fragment key={lvl.tag}>
            <div
              style={{
                flex: 1,
                padding: '20px 16px',
                border: `1px solid ${V8.divider}`,
                borderRadius: 12,
                background: '#000',
                transition: `opacity .5s ${V8.easeOutQuint}, transform .5s ${V8.easeOutQuint}`,
                transitionDelay: seen ? `${i * 160}ms` : '0ms',
                opacity: seen ? 1 : 0,
                transform: seen ? 'translateY(0)' : 'translateY(12px)',
              }}
            >
              <div style={{ fontFamily: monoFont, fontSize: 10, color: V8.fgSecondary, letterSpacing: '.14em', textTransform: 'uppercase' }}>{lvl.tag}</div>
              <div style={{ fontFamily: secondaryFont, fontWeight: 800, fontSize: 36, marginTop: 6, letterSpacing: '-.02em', color: V8.lime, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
                <CountUp run={seen} to={lvl.pct} delay={i * 160 + 300} />
                <span style={{ fontSize: 22 }}>%</span>
              </div>
              <div style={{ fontFamily: monoFont, fontSize: 10, color: V8.fgSecondary, marginTop: 6 }}>{lvl.note}</div>
            </div>
            {i < levels.length - 1 && (
              <div style={{ width: 44, position: 'relative', display: 'flex', alignItems: 'center', flex: '0 0 44px' }}>
                <div style={{ flex: 1, height: 1, background: 'rgba(145,158,171,.2)' }} />
                <div
                  className="v8-grow-pulse"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: 0,
                    width: 8,
                    height: 8,
                    borderRadius: 9999,
                    background: V8.lime,
                    boxShadow: `0 0 14px rgba(202,253,92,.8)`,
                    transform: 'translateY(-50%)',
                    animation: seen ? `v8-grow-sweep 560ms ${500 + i * 240}ms ${V8.easeOut} both` : 'none',
                  }}
                />
              </div>
            )}
          </Fragment>
        ))}
      </div>
      <div style={{ marginTop: 22, paddingTop: 16, borderTop: `1px dashed rgba(145,158,171,.14)`, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {[
          ['Red-packet',   'configurable'],
          ['Mirror-trade', 'social signal'],
          ['Analytics',    'real-time'],
        ].map((it) => (
          <div key={it[0]} style={{ fontFamily: monoFont, fontSize: 11, display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            <span style={{ color: '#fff' }}>{it[0]}</span>
            <span style={{ color: V8.fgSecondary, fontVariantNumeric: 'tabular-nums' }}>{it[1]}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes v8-grow-sweep {
          0%   { left: 0%;   opacity: 0; }
          30%  { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .v8-grow-pulse { animation: none !important; opacity: 0 !important; }
        }
      `}</style>
    </div>
  );
}
