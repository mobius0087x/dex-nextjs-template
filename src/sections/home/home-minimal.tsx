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

import { SectionSubtitle, SectionTitle } from './components/section-title';

// ----------------------------------------------------------------------

export function HomeMinimal({ sx, ...other }: StackProps) {


  const renderDescription = (
    <>
      <Stack spacing={1} sx={{ mb: { xs: 4, md: 7 } }}>
        <SectionTitle
          caption="Zero to Hero"
          title="Three keys: "
          txtGradient="From Zero to Hero"
          description="No technical knowledge required. We build everything from deployment to infrastructure."
        />
      </Stack>
      <Grid container spacing={{ xs: 4, md: 6 }} mt={4}>
        {ITEMS.map((item) => (
          <Grid xs={12} md={4} key={item.title}>
            <Box
              component={m.div}
              gap={3}
              display="flex"
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                padding: { xs: '0 20px', md: '0 24px' },
                width: { xs: '100%', md: '360px' },
                height: { xs: '450px', md: '520px' },
                backgroundImage: `url(${item.icon})`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center center',
                backgroundSize: 'contain',
              }}
            >
              <Stack spacing={2} mt={{ xs: 32, md: 36 }}>
                <Typography variant="h4" color="primary" textAlign="center">
                  {item.title}
                </Typography>
                <Typography sx={{ color: 'text.secondary' }} textAlign="center">{item.description}</Typography>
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
          <Box sx={{ position: 'absolute', top: 0, right: 0, width: 648, height: 336, background: 'url(/assets/images/home/minimal-bg.png) no-repeat center center' }} />
          <Box sx={{ position: 'relative', zIndex: 9 }}>
            {renderDescription}
          </Box>

        </Container>
      </MotionViewport>
    </Stack>
  );
}

// ----------------------------------------------------------------------

const ITEMS = [
  {
    icon: `/assets/images/home/minimal-1.png`,
    title: 'Fast Deployment with Comprehensive DeFi',
    description: 'Launch feature-rich DeFi protocols rapidly with our automated deployment pipeline.',
  },
  {
    icon: `/assets/images/home/minimal-2.png`,
    title: 'Data-Driven Growth Terminal',
    description: 'Advanced data-driven terminal for tracking activities, know more about your clients means the growth is guaranteed.',
  },
  {
    icon: `/assets/images/home/minimal-3.png`,
    title: 'Upgradeable Token Contract',
    description: 'Future-proof smart contracts with on-chain upgrade mechanisms. Feature-rich contract systems for sustainable growth.',
  },
];
