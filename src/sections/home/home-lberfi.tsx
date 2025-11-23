import type { StackProps } from '@mui/material/Stack';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { CONFIG } from 'src/config-global';
import { varAlpha, stylesMode } from 'src/theme/styles';

import { SvgColor } from 'src/components/svg-color';
import { varFade, MotionViewport } from 'src/components/animate';

import { SectionTitle } from './components/section-title';
import { CircleSvg, FloatLine, FloatPlusIcon } from './components/svg-elements';

// ----------------------------------------------------------------------

export function HomeLberfi({ sx, ...other }: StackProps) {
  const renderLines = (
    <>
      <FloatPlusIcon sx={{ top: 72, left: 72 }} />
      <FloatPlusIcon sx={{ bottom: 72, left: 72 }} />
      <FloatLine sx={{ top: 80, left: 0 }} />
      <FloatLine sx={{ bottom: 80, left: 0 }} />
      <FloatLine vertical sx={{ top: 0, left: 80 }} />
    </>
  );

  const renderDescription = (
    <>
      <Stack spacing={1} sx={{ mb: { xs: 4, md: 7 } }}>
        <SectionTitle
          caption=""
          title="With Liberfi"
          txtGradient="you will"
          sx={{ textAlign: { xs: 'center', md: 'left' } }}
        />
        <Box
          component={m.div}
          variants={varFade({ distance: 24 }).inUp}
          sx={{ color: 'text.secondary' }}
          display="flex"
        >
          <Typography sx={{ color: 'text.secondary' }}>Not just a DEX builder. A complete growth platform designed to help you scale.</Typography>
        </Box>
      </Stack>
      <Stack
        spacing={6}
        sx={{
          maxWidth: { sm: 560, md: 400 },
          mx: { xs: 'auto', md: 'unset' },
        }}
      >
        {ITEMS.map((item) => (
          <Box
            component={m.div}
            key={item.title}
            variants={varFade({ distance: 24 }).inUp}
            gap={3}
            display="flex"
          >
            <SvgColor src={item.icon} sx={{ width: 40, height: 40 }} />
            <Stack spacing={1}>
              <Typography variant="h5" component="h6">
                {item.title}
              </Typography>
              <Typography sx={{ color: 'text.secondary' }}>{item.description}</Typography>
            </Stack>
          </Box>
        ))}
      </Stack>
    </>
  );

  const renderImg = (
    <Stack
      component={m.div}
      variants={varFade({ distance: 24 }).inRight}
      alignItems="center"
      justifyContent="center"
      sx={{ height: 1, position: 'relative' }}
    >
      <Box
        sx={{
          left: 0,
          width: 720,
          borderRadius: 2,
          position: 'absolute',
          bgcolor: 'background.default',
          boxShadow: (theme) =>
            `-40px 40px 80px 0px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
          [stylesMode.dark]: {
            boxShadow: (theme) =>
              `-40px 40px 80px 0px ${varAlpha(theme.vars.palette.common.blackChannel, 0.16)}`,
          },
        }}
      >
        {/* <Box
          component="img"
          alt="Home Chart"
          src={`${CONFIG.site.basePath}/assets/images/home/home-chart.webp`}
          sx={{ width: 720 }}
        /> */}
      </Box>
    </Stack>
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
        {renderLines}

        <Container sx={{ position: 'relative' }}>
          <Grid container columnSpacing={{ xs: 0, md: 8 }} sx={{ position: 'relative', zIndex: 9 }}>
            <Grid xs={12} md={6} lg={7}>
              {renderDescription}
            </Grid>

            <Grid md={6} lg={5} sx={{ display: { xs: 'none', md: 'block' } }}>
              {renderImg}
            </Grid>
          </Grid>

          <CircleSvg variants={varFade().in} sx={{ display: { xs: 'none', md: 'block' } }} />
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
