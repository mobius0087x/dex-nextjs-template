'use client';

import Stack from '@mui/material/Stack';

import { BackToTop } from 'src/components/animate/back-to-top';
import { ScrollProgress, useScrollProgress } from 'src/components/animate/scroll-progress';

import { HomeHero } from '../home-hero';
import { HomeFAQs } from '../home-faqs';
import { HomeMinimal } from '../home-minimal';
import { HomeIntegrations } from '../home-integrations';
import { HomeAdvertisement } from '../home-advertisement';
import { HomeCases } from '../home-cases';
import { HomeGrowth } from '../home-growth';
import { HomeHighlightFeatures } from '../home-highlight-features';
import { HomeLberfi } from '../home-lberfi';
import { HomeDeploy } from '../home-deploy';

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
        <HomeMinimal />

        <HomeHighlightFeatures />

        <HomeGrowth />

        {/* <HomeForDesigner /> */}



        <HomeIntegrations />
        <HomeDeploy />
        <HomeLberfi />
        <HomeCases />
        {/* <HomePricing /> */}

        {/* <HomeTestimonials /> */}

        <HomeFAQs />

        {/* <HomeZoneUI /> */}

        <HomeAdvertisement />
      </Stack>
    </>
  );
}
