import type { MotionValue } from 'framer-motion';
import type { BoxProps } from '@mui/material/Box';
import type { StackProps } from '@mui/material/Stack';

import { useRef, useState } from 'react';
import { m, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { useResponsive } from 'src/hooks/use-responsive';

import { textGradient, varAlpha } from 'src/theme/styles';

import { varFade, MotionContainer, AnimateCountUp } from 'src/components/animate';

import { HomeChip } from './components/home-chip';
import { HeroBackground } from './components/hero-background';

// ----------------------------------------------------------------------

const smKey = 'sm';
const mdKey = 'md';
const lgKey = 'lg';

export function HomeHero({ sx, ...other }: StackProps) {
  const theme = useTheme();

  const scroll = useScrollPercent();

  const mdUp = useResponsive('up', mdKey);

  const distance = mdUp ? scroll.percent : 0;

  const y0 = useTransformY(scroll.scrollY, distance * -8);
  const y1 = useTransformY(scroll.scrollY, distance * -7);
  const y2 = useTransformY(scroll.scrollY, distance * -6);
  const y3 = useTransformY(scroll.scrollY, distance * -5);
  const y4 = useTransformY(scroll.scrollY, distance * -4);
  const y5 = useTransformY(scroll.scrollY, distance * -3);

  const opacity: MotionValue<number> = useTransform(
    scroll.scrollY,
    [0, 1],
    [1, mdUp ? Number((1 - scroll.percent / 100).toFixed(1)) : 1]
  );

  const renderHeading = (
    <MInview>
      <Box
        component="h1"
        display="flex"
        flexWrap="wrap"
        justifyContent="center"
        sx={{
          ...theme.typography.h2,
          my: 0,
          mx: 'auto',
          maxWidth: 780,
          fontFamily: theme.typography.fontSecondaryFamily,
          [theme.breakpoints.up(lgKey)]: { fontSize: 72, lineHeight: '90px' },
        }}
      >
        <Box
          component="span"
          sx={{
            width: 1,
            ...textGradient(`to right, #FFFFFF 0%, #CAFC60 100%`),
          }}
        >
          Build Your Full-Stack DEX
        </Box>
        in 10
        <Box
          component="span"
          sx={{
            ...textGradient(`to right, #FFFFFF 0%, #CAFC60 100%`),
            ml: { xs: 0.75, md: 1, xl: 1.5 },
          }}
        >
          Minutes
        </Box>
      </Box>
    </MInview>
  );

  const renderText = (
    <MInview>
      <Typography
        variant="body2"
        sx={{
          mx: 'auto',
          [theme.breakpoints.up(smKey)]: { whiteSpace: 'pre' },
          [theme.breakpoints.up(lgKey)]: { fontSize: 20, lineHeight: '36px' },
        }}
      >
        No Code · Complete Platform · Real-Time Data · Zero DevOps
      </Typography>
    </MInview>
  );

  // const renderRatings = (
  //   <MInview>
  //     <Box
  //       gap={1.5}
  //       display="flex"
  //       flexWrap="wrap"
  //       alignItems="center"
  //       justifyContent="center"
  //       sx={{ typography: 'subtitle2' }}
  //     >
  //       <AvatarGroup sx={{ [`& .${avatarClasses.root}`]: { width: 32, height: 32 } }}>
  //         {[...Array(3)].map((_, index) => (
  //           <Avatar
  //             key={_mock.fullName(index + 1)}
  //             alt={_mock.fullName(index + 1)}
  //             src={_mock.image.avatar(index + 1)}
  //           />
  //         ))}
  //       </AvatarGroup>
  //       160+ Happy customers
  //     </Box>
  //   </MInview>
  // );

  const renderButtons = (
    <Box display="flex" flexWrap="wrap" justifyContent="center" gap={{ xs: 1.5, sm: 2 }}>
      <MInview>
        <Button
          color="primary"
          size="large"
          sx={{ borderRadius: '9999px', width: { xs: '100%', sm: 220 } }}
          variant="contained"
        >
          Start Building Free →
        </Button>
      </MInview>
      <MInview>
        <Button
          color="primary"
          size="large"
          variant="outlined"
          sx={{ borderRadius: '9999px', width: { xs: '100%', sm: 220 } }}
        >
          Watch Demo
        </Button>
      </MInview>
    </Box>
  );
  const verticalDivider = (
    <Divider
      component="div"
      orientation="vertical"
      flexItem
      sx={{
        opacity: 0.16,
        border: 'none',
        width: '1px',
        background: `linear-gradient(to bottom, ${varAlpha(theme.vars.palette.grey['500Channel'], 0)} 0%, ${theme.vars.palette.grey[500]} 50%, ${varAlpha(theme.vars.palette.grey['500Channel'], 0)} 100%)`,
        display: { xs: 'none', md: 'block' },
      }}
    />
  );
  const renderIcons = (
    <MInview>
      {/* <Paper
        sx={{
          p: 3,
          borderRadius: 2,
          marginTop: 6,
          border: '1px solid rgba(119, 145, 65, 0.5)',
          background: 'transparent',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          justifyContent: 'center',
          [theme.breakpoints.down('md')]: {
            '& .MuiStack-root': {
              flexDirection: 'column',
              gap: 2,
            },
            '& .MuiDivider-root': {
              display: 'none',
            },
          },
        }}
      >
        <Stack direction="row" spacing={4} alignItems="center">
          <Box textAlign="center">
            <Typography variant="body2" color='darkgray'>
              From idea to launch
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 600,
              }}
            >
              10 Mins
            </Typography>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />

          <Box textAlign="center">
            <Typography variant="body2" color='darkgray'>
              Upfront cost
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 600,
              }}
            >
              Free
            </Typography>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />

          <Box textAlign="center">
            <Typography variant="body2" color='darkgray'>
              Code ownership
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 600,
              }}
            >
              100%
            </Typography>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />

          <Box textAlign="center">
            <Typography variant="body2" color='darkgray'>
              Revenue share
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 600,
              }}
            >
              Lowest
            </Typography>
          </Box>
        </Stack>
      </Paper> */}
      <Stack sx={{ py: { xs: 5, md: 8 }, position: 'relative' }}>

        <Stack spacing={5} direction={{ xs: 'column', md: 'row' }} divider={verticalDivider}>
          {[
            { label: 'From idea to launch', value: '10 Mins' },
            { label: 'Upfront cost', value: 'Free' },
            { label: 'Code ownership', value: '100%' },
            { label: 'Revenue share', value: 'Lowest' },
          ].map((item) => (
            <Stack key={item.label} spacing={2} sx={{ textAlign: 'center', width: 1 }}>
              <m.div variants={varFade({ distance: 24 }).inUp}>
                <Typography
                  color='primary'
                  sx={{
                    fontWeight: 'fontWeightBold',
                    fontSize: { xs: 24, md: 36 },
                    lineHeight: { xs: 32 / 24, md: 44 / 36 },
                    fontFamily: theme.typography.fontSecondaryFamily,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.value}
                </Typography>
              </m.div>

              <m.div variants={varFade({ distance: 24 }).inUp}>
                <Box
                  component="span"
                  sx={{
                    ...textGradient(
                      `90deg, ${theme.vars.palette.text.primary}, ${varAlpha(theme.vars.palette.text.primaryChannel, 0.2)}`
                    ),
                    opacity: 0.4,
                    typography: 'body2',
                    fontSize: { xs: 12, md: 14 },
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.label}
                </Box>
              </m.div>
            </Stack>
          ))}
        </Stack>

      </Stack>
    </MInview>
  );

  return (
    <Stack
      ref={scroll.elementRef}
      component="section"
      sx={{
        overflow: 'hidden',
        position: 'relative',
        [theme.breakpoints.up(mdKey)]: {
          minHeight: 760,
          height: '100vh',
          maxHeight: 1440,
          display: 'block',
          willChange: 'opacity',
          mt: 'calc(var(--layout-header-desktop-height) * -1)',
        },
        ...sx,
      }}
      {...other}
    >
      <Box
        component={m.div}
        style={{ opacity }}
        sx={{
          width: 1,
          display: 'flex',
          position: 'relative',
          flexDirection: 'column',
          transition: theme.transitions.create(['opacity']),
          [theme.breakpoints.up(mdKey)]: { height: 1, position: 'fixed', maxHeight: 'inherit' },
        }}
      >
        <Container
          component={MotionContainer}
          sx={{
            py: 3,
            gap: 5,
            zIndex: 9,
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            [theme.breakpoints.up(mdKey)]: {
              flex: '1 1 auto',
              justifyContent: 'center',
              py: 'var(--layout-header-desktop-height)',
            },
          }}
        >
          <Stack spacing={3} sx={{ textAlign: 'center' }}>
            {/* <m.div style={{ y: y0 }}><MInview><HomeChip text="Liberfi - all in one DeFi Solution" /></MInview></m.div> */}
            <m.div style={{ y: y1 }}>{renderHeading}</m.div>
            <m.div style={{ y: y2 }}>{renderText}</m.div>
          </Stack>
          {/* <m.div style={{ y: y3 }}>{renderRatings}</m.div> */}
          <m.div style={{ y: y4 }}>{renderButtons}</m.div>
          <m.div style={{ y: y5 }}>{renderIcons}</m.div>
        </Container>

        <HeroBackground />
      </Box>
    </Stack>
  );
}

// ----------------------------------------------------------------------

type MInviewProps = BoxProps & {
  children: React.ReactNode;
};

function MInview({ children, component = m.div }: MInviewProps) {
  return (
    <Box component={component} variants={varFade({ distance: 24 }).inUp}>
      {children}
    </Box>
  );
}

// ----------------------------------------------------------------------

function useTransformY(value: MotionValue<number>, distance: number) {
  const physics = {
    mass: 0.1,
    damping: 20,
    stiffness: 300,
    restDelta: 0.001,
  };

  return useSpring(useTransform(value, [0, 1], [0, distance]), physics);
}

function useScrollPercent() {
  const elementRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();

  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollY, 'change', (scrollHeight) => {
    let heroHeight = 0;

    if (elementRef.current) {
      heroHeight = elementRef.current.offsetHeight;
    }

    const scrollPercent = Math.floor((scrollHeight / heroHeight) * 100);

    if (scrollPercent >= 100) {
      setPercent(100);
    } else {
      setPercent(Math.floor(scrollPercent));
    }
  });

  return { elementRef, percent, scrollY };
}
