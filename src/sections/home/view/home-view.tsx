'use client';

import Stack from '@mui/material/Stack';

import { BackToTop } from 'src/components/animate/back-to-top';
import { ScrollProgress, useScrollProgress } from 'src/components/animate/scroll-progress';

import { HomeHero } from '../home-hero';
import { HomeFAQs } from '../home-faqs';
import { HomeAgent } from '../home-agent';
import { HomeDeploy } from '../home-deploy';
import { HomeMarkets } from '../home-markets';
import { HomeTaskEngine } from '../home-task-engine';
import { HomeTemplates as HomeTemplatesPlaceholder } from './home-templates-placeholder';
import { HomeWhereWeWin } from '../home-where-we-win';
import { HomeIntegrations } from '../home-integrations';
import { HomeAdvertisement } from '../home-advertisement';
import { HomeThreeSurfaces } from '../home-three-surfaces';

// ----------------------------------------------------------------------
// V8 Homepage composition.
// Order: Hero → Three Surfaces → Markets → Where We Win → Agent
//        → Task Engine → Deploy (legacy) → Integrations (legacy)
//        → Templates (placeholder) → FAQs (legacy) → Advertisement (V8 Close).
// Legacy sections still render their old prod content until their V8 ports land.
// ----------------------------------------------------------------------

export function HomeView() {
  const pageProgress = useScrollProgress();

  return (
    <>
      <ScrollProgress
        variant="linear"
        progress={pageProgress.scrollYProgress}
        sx={{ position: 'fixed' }}
      />

      <BackToTop />

      <HomeHero />

      <Stack sx={{ position: 'relative', bgcolor: 'background.default' }}>
        <HomeThreeSurfaces />

        <HomeMarkets />

        <HomeWhereWeWin />

        <HomeAgent />

        <HomeTaskEngine />

        <HomeDeploy />

        <HomeIntegrations />

        <HomeTemplatesPlaceholder />

        <HomeFAQs />

        <HomeAdvertisement />
      </Stack>
    </>
  );
}
