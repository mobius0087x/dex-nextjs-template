'use client';

import Stack from '@mui/material/Stack';

import { secondaryFont } from 'src/theme/core/typography';

import { CONFIG } from 'src/config-global';

import { V8, V8_URLS, StorybookIcon } from './_v8/primitives';
import { TrisurfaceCard } from './_v8/widgets';

// ----------------------------------------------------------------------
// V8 Three Surfaces — Storybook / CLI / Skill
// ----------------------------------------------------------------------

const NpmIcon = () => (
  <img
    src={`${CONFIG.site.basePath}/assets/surfaces/npm.svg`}
    alt=""
    width={16}
    height={16}
    style={{ display: 'block' }}
  />
);

const SkillIcon = () => (
  <img
    src={`${CONFIG.site.basePath}/assets/surfaces/skill.svg`}
    alt=""
    width={14}
    height={14}
    style={{ display: 'block', filter: 'drop-shadow(0 0 2px rgba(181,139,255,.5))' }}
  />
);

export function HomeThreeSurfaces() {
  return (
    <Stack component="section" sx={{ py: 14, borderTop: `1px solid ${V8.dividerSoft}`, bgcolor: 'background.default' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontFamily: secondaryFont, fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', lineHeight: 1.08, letterSpacing: '-.02em', margin: 0, color: '#fff' }}>
            One DEX. <span className="grad-accent">Three ways to build.</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          <TrisurfaceCard
            tag="Storybook"
            tagColor={V8.lime}
            title="No-code, browser-first."
            desc="Pick a template. Set fees. Deploy to a subdomain."
            cta="Open Storybook"
            cmd="storybook.liberfi.io"
            href={V8_URLS.storybook}
            icon={<StorybookIcon />}
          />
          <TrisurfaceCard
            tag="CLI · npm"
            tagColor={V8.cyan}
            title="CLI-native. Script-friendly."
            desc="Install @liberfi.io/cli. Deploy from your terminal or any CI pipeline."
            cta="View on npm"
            cmd="npm i @liberfi.io/cli"
            href={V8_URLS.cli}
            copyable
            icon={<NpmIcon />}
          />
          <TrisurfaceCard
            tag="Skill · agent"
            tagColor="#B58BFF"
            title="Prompt-first, agent-native."
            desc="Your agent uses the Skill to deploy, configure, and operate DEX instances."
            cta="Browse on GitHub"
            cmd="liberfi-skill install dex"
            hedge="shipping Q2 · beta"
            href={V8_URLS.skills}
            copyable
            icon={<SkillIcon />}
          />
        </div>
      </div>
    </Stack>
  );
}
