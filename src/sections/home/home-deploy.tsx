import type { StackProps } from '@mui/material/Stack';

import { useRef } from 'react';
import { m, useScroll, useSpring, useTransform } from 'framer-motion';
import StartIcon from 'src/assets/icons/start-icon';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { varAlpha } from 'src/theme/styles';

import { useResponsive } from 'src/hooks/use-responsive';

import { MotionViewport } from 'src/components/animate';

import { SectionSubtitle, SectionTitle } from './components/section-title';
import { FloatLine, FloatPlusIcon } from './components/svg-elements';

// ----------------------------------------------------------------------

export function HomeDeploy({ sx, ...other }: StackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mdUp = useResponsive('up', 'md');

  return (
    <Stack
      ref={containerRef}
      component="section"
      sx={{
        position: 'relative',
        height: mdUp ? '300vh' : 'auto',
        ...sx,
      }}
      {...other}
    >
      <StickyContent containerRef={containerRef} mdUp={mdUp} />
    </Stack>
  );
}

// ----------------------------------------------------------------------

function StickyContent({ containerRef, mdUp }: { containerRef: React.RefObject<HTMLDivElement>, mdUp: boolean }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const physics = { damping: 20, mass: 0.2, stiffness: 100 };
  const smoothProgress = useSpring(scrollYProgress, physics);

  const firstCardOpacity = useTransform(smoothProgress, [0, 1], [1, 1]);
  const firstCardScale = useTransform(smoothProgress, [0, 1], [1, 1]);

  const rightContentY = useTransform(smoothProgress, [0, 0.2, 0.8, 1], ['0%', '0%', '-50%', '-50%']);

  const section1Opacity = useTransform(smoothProgress, [0.2, 0.5], [1, 0]);
  const section2Opacity = useTransform(smoothProgress, [0.5, 0.8], [0, 1]);

  return (
    <Box
      sx={{
        position: mdUp ? 'sticky' : 'relative',
        top: 0,
        height: mdUp ? '100vh' : 'auto',
        width: '100%',
        overflow: mdUp ? 'hidden' : 'visible',
        py: mdUp ? 0 : 10,
      }}
    >
      <Container maxWidth={false} sx={{ height: '100%' }}>
        <Grid container sx={{ height: '100%' }} spacing={mdUp ? 0 : 5}>
          <Grid xs={12} md={6} sx={{ position: 'relative', height: mdUp ? '100%' : 'auto' }}>
            <Box
              sx={{
                position: mdUp ? 'absolute' : 'relative',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                p: { xs: 2, md: 0 }
              }}
            >

              <Box
                component={m.div}
                style={mdUp ? { opacity: firstCardOpacity, scale: firstCardScale } : {}}
                sx={{
                  position: mdUp ? 'absolute' : 'relative',
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <LeftCard
                  title="Your Token,"
                  title2="Your Economy"
                  description="One-Click Native Token Deployment with built-in value accrual in minutes."
                  detailedDesc="Advanced utilities including staking mechanisms, governance modules, and cross-chain synchronization available in future releases."
                />
              </Box>
            </Box>
          </Grid>

          <Grid xs={12} md={6} sx={{ height: '100%', overflow: mdUp ? 'hidden' : 'visible' }}>
            <Box
              component={m.div}
              style={mdUp ? { y: rightContentY } : {}}
              sx={{
                height: mdUp ? '200vh' : 'auto',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'grey.900',

              }}
            >
              <Box
                component={m.div}
                style={mdUp ? { opacity: section1Opacity } : {}}
                sx={{ height: mdUp ? '100vh' : 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'end' }}
              >
                <RightContent steps={DEPLOY_STEPS} title="Deploy Your Token Infrastructure" subtitle="Launch a feature-complete token economy in 4 simple steps" />
              </Box>

              <Box
                component={m.div}
                style={mdUp ? { opacity: section2Opacity } : {}}
                sx={{ height: mdUp ? '100vh' : 'auto', display: 'flex', alignItems: 'center' }}
              >
                <RightContent steps={FEATURES_STEPS} title="What You Get" subtitle="Based on our Feature-rich Token Launch Tools, you will receive" />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

// ----------------------------------------------------------------------

function LeftCard({ title, title2, description, detailedDesc }: { title: string, title2: string, description: string, detailedDesc: string }) {
  const theme = useTheme();
  return (
    <Stack
      sx={{
        width: '100%',
        height: '100%',
        // maxWidth: 520,
        p: { xs: 4, md: 12 },

        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        textAlign: { xs: 'center', md: 'left' },
        boxShadow: theme.shadows[10],
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        flexDirection: 'column',
      }}
    >
      <SectionSubtitle title="Token Deployment" />
      <Stack spacing={0.5} direction="row" alignItems="center" sx={{ borderRadius: 4, backgroundColor: 'black', padding: '8px 12px', width: 'fit-content' }}>
        <StartIcon />
        <Typography
          component={m.p}
          variant="body2"
          sx={{ color: 'primary.main' }}
        >
          Token Deployment
        </Typography>
      </Stack>
      <SectionTitle
        title={title}
        txtGradient={title2}
        sx={{ textAlign: { xs: 'center', md: 'left' } }}
        slotProps={{
          caption: { sx: { color: varAlpha(theme.vars.palette.primary.contrastTextChannel, 0.6) } },
          title: {
            sx: {
              color: 'primary.contrastText',
              '& span': {
                background: `linear-gradient(to right, ${theme.palette.primary.contrastText}, ${varAlpha(theme.vars.palette.primary.contrastTextChannel, 0.6)})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              },
            },
          },
        }}
      />
      <Box sx={{ mt: 3, textAlign: { xs: 'center', md: 'left' } }}>
        <Typography variant="h6" sx={{ color: varAlpha(theme.vars.palette.primary.contrastTextChannel, 0.8), fontWeight: 400, mb: 2 }}>
          {description}
        </Typography>
        <Typography sx={{ color: varAlpha(theme.vars.palette.primary.contrastTextChannel, 0.7), lineHeight: 1.8 }}>
          {detailedDesc}
        </Typography>
      </Box>
    </Stack>
  );
}

function RightContent({ steps, title, subtitle }: { steps: any[], title: string, subtitle: string }) {
  const theme = useTheme();

  return (
    <Stack
      justifyContent="center"
      sx={{
        width: '100%',
        pl: { md: 8 },
        pr: { md: 4 },
        py: { xs: 8, md: 0 },

      }}
    >
      <Stack spacing={2} sx={{ mb: 5 }}>
        <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 700 }}>
          {title}
        </Typography>
        <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
          {subtitle}
        </Typography>
      </Stack>

      <Stack spacing={0}>
        {steps.map((step, index) => (
          <Box
            key={step.number}
            sx={{
              display: 'flex',
              gap: 3,
              position: 'relative',
              pb: 6,
              '&::after': {
                content: '""',
                position: 'absolute',
                left: { xs: 20, md: 24 },
                top: 48,
                bottom: 0,
                width: '2px',
                background: `linear-gradient(to bottom, ${theme.palette.primary.main}, ${varAlpha(theme.vars.palette.primary.mainChannel, 0.1)})`,
                display: index === steps.length - 1 ? 'none' : { xs: 'none', md: 'block' },
              },
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                minWidth: 48,
                borderRadius: '50%',
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '1.25rem',
                flexShrink: 0,
                position: 'relative',
                zIndex: 1,
              }}
            >
              {step.number}
            </Box>
            <Stack spacing={1.5} sx={{ flex: 1, pt: 0.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {step.title}
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '0.95rem' }}>
                {step.description}
              </Typography>
            </Stack>
          </Box>
        ))}
      </Stack>
    </Stack>
  );
}

const DEPLOY_STEPS = [
  {
    number: 1,
    title: 'Configure Parameters',
    description: 'Define token specifications including name, symbol, and total supply. Configure buyback ratio with default 20% allocation.',
  },
  {
    number: 2,
    title: 'Initialize Liquidity',
    description: 'Deposit USDC to designated contract address. Smart contract validates deposited amount before proceeding.',
  },
  {
    number: 3,
    title: 'Automated Deployment',
    description: 'Liberfi autonomously deploys smart contract, generates token address, and injects liquidity with time-lock.',
  },
  {
    number: 4,
    title: 'Verification & Testing',
    description: 'Execute comprehensive testing including buyback validation and system integrity audit before launch.',
  },
];

const FEATURES_STEPS = [
  {
    number: 1,
    title: 'Well-Managed Token Infra',
    description: 'Industry-leading security team ensures battle-tested contracts. Seamless upgrade and synchronization support solves deployment complexity.',
  },
  {
    number: 2,
    title: 'Transparent Tokenomics',
    description: 'Monitor your token economy with live analytics. Track buyback volumes, burn amounts, and price trends.',
  },
  {
    number: 3,
    title: 'Aligned Incentives',
    description: 'Your token becomes the heartbeat of your DEX. Token holders benefit directly from platform success.',
  },
];
