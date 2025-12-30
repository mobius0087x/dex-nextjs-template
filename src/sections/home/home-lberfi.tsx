import type { StackProps } from '@mui/material/Stack';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { CONFIG } from 'src/config-global';
import { varAlpha, stylesMode } from 'src/theme/styles';

import { varFade, MotionViewport } from 'src/components/animate';

import { SectionTitle } from './components/section-title';
import { CircleSvg, FloatLine, FloatPlusIcon } from './components/svg-elements';

// ----------------------------------------------------------------------

export function HomeLberfi({ sx, ...other }: StackProps) {

  const renderDescription = (
    <>
      <Stack spacing={1} sx={{ mb: { xs: 4, md: 7 } }}>
        <SectionTitle
          caption=""
          title="With Liberfi"
          txtGradient="you will"
          sx={{ textAlign: { xs: 'center', md: 'center' } }}
        />
        <Box
          component={m.div}
          variants={varFade({ distance: 24 }).inUp}
          sx={{ color: 'text.secondary', justifyContent: 'center' }}
          display="flex"
        >
          <Typography sx={{ color: 'text.secondary' }}>Not just a DEX builder. A complete growth platform designed to help you scale.</Typography>
        </Box>
      </Stack>
      <Grid container spacing={{ xs: 3, md: 4 }}>
        {ITEMS.map((item) => (
          <Grid xs={12} md={4} key={item.title}>
            <Box
              component={m.div}
              variants={varFade({ distance: 24 }).inUp}
              display="flex"
              flexDirection="column"
              alignItems="center"
              mb={3}
              sx={{
                borderRadius: 2,
                padding: { xs: 3, md: 4 },
                width: '100%',
                height: '100%',
                background: 'linear-gradient(180deg, #131411 0%, #0B0B0B 100%)',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Box sx={{ background: 'linear-gradient(180deg, rgba(202, 253, 92, 0.1) 0%, rgba(87, 110, 37, 0.1) 100%)', borderRadius: 2, padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Box
                  component="img"
                  src={item.icon}
                  alt={item.title}
                  sx={{
                    width: 28,
                    height: 28,
                    objectFit: 'contain',
                  }}
                />
              </Box>
              <Stack spacing={1.5} sx={{ flexGrow: 1, textAlign: 'center', alignItems: 'center' }}>
                <Typography
                  variant="h5"
                  component="h6"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.25rem' },
                    color: 'text.primary',
                    textAlign: 'center'
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    color: 'text.secondary',
                    fontSize: { xs: '0.8125rem', md: '0.9375rem' },
                    lineHeight: 1.6,
                    textAlign: 'center'
                  }}
                >
                  {item.description}
                </Typography>
              </Stack>
            </Box>
          </Grid>
        ))}
      </Grid>
    </>
  );



  return (
    <Stack
      component="section"
      sx={{
        overflow: 'hidden',
        position: 'relative',
        py: { xs: 10, md: 20 },
        ...sx,
      }}
      {...other}
    >
      <MotionViewport>
        <Container sx={{ position: 'relative' }}>
          <Box sx={{ position: 'relative', zIndex: 9 }}>
            {renderDescription}
          </Box>

          {/* <CircleSvg variants={varFade().in} sx={{ display: { xs: 'none', md: 'block' } }} /> */}
        </Container>
      </MotionViewport>
    </Stack>
  );
}

// ----------------------------------------------------------------------

const ITEMS = [
  {
    icon: `${CONFIG.site.basePath}/assets/icons/home/ic-blockchain.svg`,
    title: 'Lightning Fast Deployment',
    description: 'From signup to live DEX in 20 mins. Automated deployment pipeline handles everything.',
  },
  {
    icon: `${CONFIG.site.basePath}/assets/icons/home/ic-defi.svg`,
    title: 'Built-in Growth Engine',
    description: 'Multi-level referral system, red packet campaigns, and social trading signals drive viral growth.',
  },
  {
    icon: `${CONFIG.site.basePath}/assets/icons/home/ic-yield.svg`,
    title: 'Revenue Sharing Model',
    description: 'Only 0.1% trading fee. No upfront costs. We succeed when you succeed.',
  },
  {
    icon: `${CONFIG.site.basePath}/assets/icons/home/ic-security.svg`,
    title: 'Battle-Tested Security',
    description: 'Audited smart contracts, anti-rug mechanisms, and liquidity locks protect your users.',
  },
  {
    icon: `${CONFIG.site.basePath}/assets/icons/home/ic-mining.svg`,
    title: 'Continuous Innovation',
    description: 'Auto-updates with new features. Access to emerging protocols as they launch.',
  },
  {
    icon: `${CONFIG.site.basePath}/assets/icons/home/ic-bridge.svg`,
    title: 'Multi-Chain Support',
    description: 'Start with Solana, expand to EVM, BSC and more. One platform, all chains.',
  },
];
