import type { StackProps } from '@mui/material/Stack';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

import { CONFIG } from 'src/config-global';

import { varScale, MotionViewport } from 'src/components/animate';

import { SectionTitle } from './components/section-title';
import { FloatLine, FloatDotIcon } from './components/svg-elements';

// ----------------------------------------------------------------------

export function HomeIntegrations({ sx, ...other }: StackProps) {


  const renderDescription = (
    <SectionTitle
      title="Grow Faster with"
      txtGradient="Data-Driven Insights"
      description={
        <>
          <Box component="span" sx={{ mb: 1, display: 'block' }}>
            Advanced dashboard for DEX metrics, referral performance, and platform insights.
          </Box>
          {/* <Box
            component="span"
            sx={{ fontStyle: 'italic', color: 'text.disabled', typography: 'caption' }}
          >
            * Only includes authentication methods.
            <br />* Database not included.
          </Box> */}
        </>
      }
      sx={{ textAlign: { xs: 'center', md: 'left' } }}
    />
  );

  const renderImg = (
    <Box
      component={m.img}
      variants={{ ...varScale().in, initial: { scale: 0.8, opacity: 0 } }}
      alt="Integration"
      src={`${CONFIG.site.basePath}/assets/illustrations/illustration-integration.png`}
      sx={{ maxWidth: '100%', objectFit: 'cover', aspectRatio: '1/1' }}
    />
  );

  return (
    <Stack component="section" sx={{ pt: 10, ...sx }} {...other}>
      <MotionViewport>
        <Container>
          <Grid disableEqualOverflow container spacing={{ xs: 5, md: 8 }}>
            <Grid xs={12} md={6} lg={6} sx={{ position: 'relative' }}>
              {renderDescription}
              <Box sx={{ 
                background: 'url(/assets/illustrations/grow-bg.png) no-repeat center center', 
                backgroundSize: 'cover', 
                backgroundPosition: 'center', 
                backgroundRepeat: 'no-repeat', 
                width: { xs: '280px', md: '650px' }, 
                height: { xs: '160px', md: '375px' }, 
                position: 'absolute', 
                top: { xs: 120, md: 200 }, 
                right: 0,
                display: { xs: 'block', md: 'block' }
              }} />
            </Grid>

            <Grid xs={12} md={6} lg={6} sx={{ textAlign: { xs: 'center', md: 'right' } }}>
              {renderImg}
            </Grid>
          </Grid>
        </Container>
      </MotionViewport>
    </Stack>
  );
}
