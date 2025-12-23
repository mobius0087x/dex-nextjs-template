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

export function HomeGrowth({ sx, ...other }: StackProps) {


  const renderDescription = (
    <>
      <Stack spacing={1} sx={{ mb: { xs: 4, md: 7 } }}>
        <SectionTitle
          center
          caption="Growth Engine"
          title="Built-in Viral"
          txtGradient="Growth Mechanics"
          sx={{ textAlign: { xs: 'center', md: 'center' } }}
          description="Not just a DEX. A complete growth platform with mechanisms that turn users into promoters."
        />
      </Stack>

      <Grid container spacing={{ xs: 4, md: 4 }} mt={4}>
        {ITEMS.map((item) => (
          <Grid xs={12} md={3} key={item.title}>
            <Box
              component={m.div}
              variants={varFade({ distance: 24 }).inUp}
              display="flex"
              flexDirection="column"
              sx={{
                borderRadius: 2,
                padding: '44px 30px',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(180deg, #131411 0%, #0B0B0B 100%)',
              }}
            >
              <SvgColor
                src={item.icon}
                sx={{
                  width: 90,
                  height: 90,
                  color: '#CAFD5C',
                }}
              />
              <Box sx={{
                padding: '6px 10px',
                backgroundColor: '#252525',
                borderRadius: 2,
                width: 'fit-content',
                mt: 8
              }}>
                <Typography variant="body2" component="p" color="primary">
                  {item.context}
                </Typography>
              </Box>
              <Stack spacing={1} mt={3} sx={{ flexGrow: 1 }}>
                <Typography variant="h6" component="h6" >
                  {item.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary' }}>{item.description}</Typography>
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
    icon: `${CONFIG.site.basePath}/assets/icons/home/ic-signals.svg`,
    title: 'Multi-Level Referral',
    description: 'Customised referral mechanism is supported for your needs. Building your own growth system & get more volume & users.',
    context: '30% Commission'
  },
  {
    icon: `${CONFIG.site.basePath}/assets/icons/home/ic-governance.svg`,
    title: 'Red Packet Campaigns',
    description: 'Task-based, invite-only, or random red packets. Viral mechanics that drive registration and engagement.',
    context: '10x viral growth'
  },
  {
    icon: `${CONFIG.site.basePath}/assets/icons/home/ic-yield.svg`,
    title: 'Token Buyback',
    description: '0.1% of fees auto-buys platform tokens. Creates sustainable value and holder incentives.',
    context: 'Auto appreciation'
  },
  {
    icon: `${CONFIG.site.basePath}/assets/icons/home/ic-token.svg`,
    title: 'Trading Signals',
    description: 'Social trading features turn transactions into shareable content. Users become content creators.',
    context: 'Social + Trading'
  },
];
