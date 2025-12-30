import type { StackProps } from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';

import { CONFIG } from 'src/config-global';

import { SvgColor } from 'src/components/svg-color';
import { varFade, MotionViewport } from 'src/components/animate';

import { FloatLine, FloatPlusIcon } from './components/svg-elements';
import { SectionTitle } from './components/section-title';

// ----------------------------------------------------------------------

export function HomeAdvertisement({ sx, ...other }: StackProps) {


  const renderDescription = (
    <Stack spacing={{ xs: 3, md: 5 }} sx={{ zIndex: 9, width: '100%', textAlign: { xs: 'center', md: 'center' } }}>
      <SectionTitle
        title=""
        center
        txtGradient="Ready to Build Your DEX ?"
        description="Join hundreds of projects launching their own trading platforms. Zero upfront costs, full ownership, launch in hours."
        sx={{ textAlign: 'center' }}
      />
      <Stack
        spacing={2}
        direction={{ xs: 'column', sm: 'row' }}
        flexWrap="wrap"
        justifyContent={{ xs: 'center', md: 'center' }}
        sx={{ width: '100%' }}
      >
        <m.div variants={varFade({ distance: 24 }).inRight} style={{ width: '100%', maxWidth: '100%' }}>
          <Button
            color="primary"
            size="large"
            sx={{
              borderRadius: '9999px',
              width: { xs: '100%', sm: 220 },
              fontSize: { xs: '0.875rem', md: '1rem' },
              py: { xs: 1.25, md: 1.5 },
            }}
            variant="contained"
          >
            Start Building Free →
          </Button>
        </m.div>

        <m.div variants={varFade({ distance: 24 }).inRight} style={{ width: '100%', maxWidth: '100%' }}>
          <Button
            color="primary"
            size="large"
            variant="outlined"
            sx={{
              borderRadius: '9999px',
              width: { xs: '100%', sm: 220 },
              fontSize: { xs: '0.875rem', md: '1rem' },
              py: { xs: 1.25, md: 1.5 },
            }}
          >
            Schedule Demo
          </Button>
        </m.div>
      </Stack>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 2, sm: 3 }}
        justifyContent="center"
        alignItems="center"
        flexWrap="wrap"
      >
        <Stack spacing={1.5} direction="row" alignItems="center">
          <Box sx={{ width: { xs: 8, md: 10 }, height: { xs: 8, md: 10 }, backgroundColor: 'primary.main', borderRadius: '50%', flexShrink: 0 }} />
          <Typography sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}>
            Code-less Building
          </Typography>
        </Stack>
        <Stack spacing={1.5} direction="row" alignItems="center">
          <Box sx={{ width: { xs: 8, md: 10 }, height: { xs: 8, md: 10 }, backgroundColor: 'primary.main', borderRadius: '50%', flexShrink: 0 }} />
          <Typography sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}>
            20 Mins setup
          </Typography>
        </Stack>
        <Stack spacing={1.5} direction="row" alignItems="center">
          <Box sx={{ width: { xs: 8, md: 10 }, height: { xs: 8, md: 10 }, backgroundColor: 'primary.main', borderRadius: '50%', flexShrink: 0 }} />
          <Typography sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}>
            Full support
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );


  return (
    <Stack component="section" sx={{ position: 'relative', ...sx }} {...other}>
      <Box
        component="video"
        autoPlay
        loop
        muted
        playsInline
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: { xs: '100%', md: 'auto' },
          objectFit: 'cover',
        }}
      >
        <source src={`${CONFIG.site.basePath}/assets/video/ready.mp4`} type="video/mp4" />
      </Box>
      <MotionViewport>
        <Container sx={{ position: 'relative', zIndex: 9 }}>
          <Stack
            spacing={{ xs: 3, md: 5 }}
            alignItems="center"
            direction={{ xs: 'column', md: 'row' }}
            sx={{
              py: { xs: 6, md: 10 },
              px: { xs: 2, md: 5 },
              borderRadius: 3,
              overflow: 'hidden',
              position: 'relative',
              textAlign: { xs: 'center', md: 'center' },
            }}
          >

            {renderDescription}
          </Stack>
        </Container>
      </MotionViewport>
    </Stack>
  );
}
