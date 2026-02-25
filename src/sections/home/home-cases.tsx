import type { StackProps } from '@mui/material/Stack';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { CONFIG } from 'src/config-global';
import { varAlpha, stylesMode, textGradient } from 'src/theme/styles';

import { SvgColor } from 'src/components/svg-color';
import { varFade, MotionViewport } from 'src/components/animate';

import { SectionTitle } from './components/section-title';
import { CircleSvg, FloatLine, FloatPlusIcon } from './components/svg-elements';

// ----------------------------------------------------------------------

export function HomeCases({ sx, ...other }: StackProps) {

  const renderDescription = (
    <>
      <Box sx={{ mb: { xs: 4, md: 7 }, display: 'flex', justifyContent: 'center' }}>
        <SectionTitle
          caption="Use Cases"
          title=""
          center
          txtGradient="Liberfi is for..."
          description="Whether you're a community, project, influencer, or entrepreneur - Liberfi empowers you to build your own trading ecosystem"
          sx={{ textAlign: 'center' }}
        />
      </Box>
      <Box sx={{ position: 'relative' }}>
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
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
            opacity: 1,
            display: { xs: 'none', md: 'block' },
          }}
        >
          <source src={`${CONFIG.site.basePath}/assets/video/cases.mp4`} type="video/mp4" />
        </Box>
        {/* <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.8) 100%)',
            zIndex: 1,
            borderRadius: 2,
          }}
        /> */}
        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ position: 'relative', zIndex: 2 }}>
          {ITEMS.map((item) => (
            <Grid xs={12} md={6} key={item.title}>
              <Box
                component={m.div}
                variants={varFade({ distance: 24 }).inUp}
                gap={3}
                display="flex"
                sx={{ 
                  borderRadius: 2, 
                  padding: '40px 30px', 
                  width: '100%', 
                  height: '100%', 
                  border: '1px solid', 
                  borderColor: 'rgba(202,253,92,0.3)',
                }}
              >
                <Stack spacing={4}>
                  <Stack spacing={2}>
                    <Typography variant="h5" component="h6" sx={{
                      ...textGradient(`to right, #FFFFFF 0%, #CAFC60 100%`),
                    }}>
                      {item.title}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary' }}>{item.description}</Typography>
                  </Stack>
                  <Stack spacing={2} direction="row">
                    {item.items.map((itemItem) => (
                      <Box key={itemItem} sx={{ borderRadius: 2, padding: '6px 10px', backgroundColor: 'rgba(202,253,92,0.05)', border: '1px solid', borderColor: 'rgba(202,253,92,0.3)', width: 'fit-content' }}>
                        <Typography sx={{ color: '#B8CE88', fontSize: '12px' }}>{itemItem}</Typography>
                      </Box>
                    ))}
                  </Stack>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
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
    title: 'Communities & DAOs',
    description: 'Audited smart contracts, anti-rug mechanisms, and liquidity locks protect your users.',
    items: [
      'Gaming communities',
      'NFT projects',
      'Social DAOs'
    ],
  },
  {
    title: 'Project Teams',
    description: 'White-label DEX for your project with built-in token economics and growth mechanisms.',
    items: [
      'DeFi protocols',
      'L1 / L2 projects',
      'GameFi platforms'
    ],
  },
  {
    title: 'Regional Platforms',
    description: 'Create localized trading experiences with region-specific features and compliance.',
    items: [
      'Regional exchanges',
      'Local communities',
      'Geographic DAOs'
    ],
  },
  {
    title: 'Influencers & KOLs',
    description: 'Monetize your audience with a branded DEX. Turn followers into traders and earn commission.',
    items: [
      'Crypto influencers',
      'Trading educators',
      'Content creators'
    ],
  },
];
