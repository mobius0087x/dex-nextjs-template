'use client';

import Stack from '@mui/material/Stack';

import { monoFont, secondaryFont, primaryFont } from 'src/theme/core/typography';

import { V8, V8_URLS, DotStrip } from './_v8/primitives';
import { AgentSessionLog } from './_v8/widgets';

// ----------------------------------------------------------------------
// V8 Agent-native — dated commands + session log (signature section)
// ----------------------------------------------------------------------

export function HomeAgent() {
  return (
    <Stack component="section" sx={{ py: 14, borderTop: `1px solid ${V8.dividerSoft}`, bgcolor: 'background.default' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontFamily: secondaryFont, fontWeight: 800, fontSize: 'clamp(36px, 5vw, 56px)', lineHeight: 1.02, letterSpacing: '-.025em', margin: 0, color: '#fff' }}>
            Built for <span className="grad-accent" style={{ fontStyle: 'italic' }}>agents.</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 64, alignItems: 'start' }}>
          <div>
            <p style={{ fontFamily: primaryFont, fontSize: 16, color: V8.fgSecondary, lineHeight: 1.65, margin: 0, maxWidth: 460 }}>
              Your DEX as a skill — not an afterthought. Git-hosted, MCP-compatible, agent-readable. From day one.
            </p>
            <div style={{ marginTop: 28 }}>
              <div style={{ fontFamily: monoFont, fontSize: 10, letterSpacing: '.14em', color: V8.fgSecondary, textTransform: 'uppercase', marginBottom: 10 }}>Commands</div>
              {[
                { cmd: '$ npm i @liberfi.io/cli',     hedge: null },
                { cmd: '$ liberfi-skill install dex', hedge: 'shipping Q2 · beta' },
              ].map((it) => (
                <div key={it.cmd} style={{ padding: '10px 14px', background: '#050505', border: `1px solid ${V8.dividerSoft}`, borderRadius: 8, fontFamily: monoFont, fontSize: 12.5, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>{it.cmd}</span>
                  {it.hedge && (
                    <span style={{ fontSize: 9, color: V8.amber, padding: '1px 6px', borderRadius: 9999, border: `1px solid rgba(255,171,0,.4)`, letterSpacing: '.12em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{it.hedge}</span>
                  )}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 22 }}>
              <div style={{ fontFamily: monoFont, fontSize: 10, letterSpacing: '.14em', color: V8.fgSecondary, textTransform: 'uppercase', marginBottom: 10 }}>Attributes</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <DotStrip items={['type-safe', 'tree-shakable', '< 50KB gzipped']} />
                <DotStrip items={['MCP-compatible', 'JSON contract', 'no wrapper code']} />
                <DotStrip items={['deterministic', 'permission-scoped', 'agent-readable']} />
              </div>
            </div>
            <div style={{ marginTop: 28 }}>
              <a
                href={V8_URLS.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  border: `1px solid ${V8.lime}`,
                  background: 'transparent',
                  color: V8.lime,
                  padding: '10px 20px',
                  borderRadius: 9999,
                  fontFamily: primaryFont,
                  fontSize: 14,
                  fontWeight: 700,
                  textDecoration: 'none',
                  transition: `background .16s ${V8.easeOutQuint}, color .16s ${V8.easeOutQuint}`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = V8.lime;
                  e.currentTarget.style.color = '#000';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = V8.lime;
                }}
              >
                Watch the repo for beta →
              </a>
            </div>
          </div>
          <AgentSessionLog />
        </div>
      </div>
    </Stack>
  );
}
