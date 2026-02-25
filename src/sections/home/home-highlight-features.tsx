import type { StackProps } from '@mui/material/Stack';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import SvgIcon from '@mui/material/SvgIcon';
import Typography from '@mui/material/Typography';

import { useClientRect } from 'src/hooks/use-client-rect';

import { CONFIG } from 'src/config-global';

import { MotionViewport } from 'src/components/animate';
import { Carousel, useCarousel, CarouselDotButtons } from 'src/components/carousel';

import { SectionTitle } from './components/section-title';

// ----------------------------------------------------------------------

export function HomeHighlightFeatures({ sx, ...other }: StackProps) {
  const containerRoot = useClientRect();

  const carousel = useCarousel({
    slidesToShow: 1,
    slidesToScroll: 1,
    loop: true,
  });

  return (
    <Stack
      component="section"
      sx={{ position: 'relative', ...sx }}
      {...other}
    >
      <MotionViewport sx={{}}>
        <Container>
          <Stack
            ref={containerRoot.elementRef}
            spacing={5}
            alignItems={{ xs: 'center', md: 'flex-start' }}
            sx={{ textAlign: { xs: 'center', md: 'left' } }}
          >
            <SectionTitle caption="Complete Suite" title="8+ Trading Features," txtGradient="One Platform" description="Pre-built modules: DEX, aggregation, perpetuals, prediction markets, and more." sx={{ textAlign: 'left' }} />

            <Stack sx={{ position: 'relative', width: '100%' }}>
              <Box sx={{ position: 'relative' }}>
                <Carousel carousel={carousel}>
                  {ITEMS.map((item, index) => (
                    <Box
                      key={index}
                      sx={{
                        position: 'relative',
                        width: '100%',
                        borderRadius: 3,
                        overflow: 'hidden',
                        aspectRatio: '16/10',
                        '& img': {
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        },
                      }}
                    >
                      {item.imgUrl.map((url, imgIndex) => (
                        <Box
                          key={imgIndex}
                          component="img"
                          src={url}
                          alt={item.title}
                          sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                      ))}

                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          background: 'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.6) 100%)',
                          backdropFilter: 'blur(10px)',
                          WebkitBackdropFilter: 'blur(10px)',
                          p: { xs: 2, md: 3 },
                        }}
                      >
                        <Typography
                          variant="h5"
                          sx={{
                            color: '#CAFD5C',
                            fontWeight: 'bold',
                            mb: { xs: 0.5, md: 1 },
                            fontSize: { xs: '1.125rem', md: '1.5rem' },
                            lineHeight: { xs: 1.4, md: 1.5 },
                          }}
                        >
                          {item.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            fontSize: { xs: '0.75rem', md: '1rem' },
                            lineHeight: { xs: 1.5, md: 1.6 },
                          }}
                        >
                          {item.subtitle}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Carousel>

                <ButtonBase
                  onClick={carousel.arrows.onClickPrev}
                  disabled={carousel.arrows.disablePrev}
                  sx={{
                    position: 'absolute',
                    left: { xs: -24, md: -48 },
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    p: { xs: 1, md: 1.5 },
                    borderRadius: '50%',
                    color: 'common.white',
                    '&:hover': { opacity: 0.8 },
                    '&.Mui-disabled': { opacity: 0.3 },
                    display: { xs: 'none', sm: 'flex' },
                  }}
                >
                  <SvgIcon sx={{ width: { xs: 24, md: 32 }, height: { xs: 24, md: 32 } }}>
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="M15.488 4.43a.75.75 0 0 1 .081 1.058L9.988 12l5.581 6.512a.75.75 0 1 1-1.138.976l-6-7a.75.75 0 0 1 0-.976l6-7a.75.75 0 0 1 1.057-.081"
                      clipRule="evenodd"
                    />
                  </SvgIcon>
                </ButtonBase>

                <ButtonBase
                  onClick={carousel.arrows.onClickNext}
                  disabled={carousel.arrows.disableNext}
                  sx={{
                    position: 'absolute',
                    right: { xs: -24, md: -48 },
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    p: { xs: 1, md: 1.5 },
                    borderRadius: '50%',
                    color: 'common.white',
                    '&:hover': { opacity: 0.8 },
                    '&.Mui-disabled': { opacity: 0.3 },
                    display: { xs: 'none', sm: 'flex' },
                  }}
                >
                  <SvgIcon sx={{ width: { xs: 24, md: 32 }, height: { xs: 24, md: 32 } }}>
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="M8.512 4.43a.75.75 0 0 1 1.057.082l6 7a.75.75 0 0 1 0 .976l-6 7a.75.75 0 0 1-1.138-.976L14.012 12L8.431 5.488a.75.75 0 0 1 .08-1.057"
                      clipRule="evenodd"
                    />
                  </SvgIcon>
                </ButtonBase>
              </Box>

              <Stack
                direction="row"
                alignItems="center"
                justifyContent="flex-end"
                sx={{ mt: { xs: 2, md: 3 } }}
              >
                <CarouselDotButtons
                  scrollSnaps={carousel.dots.scrollSnaps}
                  selectedIndex={carousel.dots.selectedIndex}
                  onClickDot={carousel.dots.onClickDot}
                  sx={{ color: '#CAFD5C' }}
                />
              </Stack>
            </Stack>

          </Stack>
        </Container>
      </MotionViewport>
    </Stack>
  );
}


const ITEMS = [
  {
    title: 'Perpetual DEX',
    subtitle: 'High-leverage perpetual trading via Hyperliquid. Up to 50x leverage with minimal slippage.',
    imgUrl: [`${CONFIG.site.basePath}/assets/images/home/bg1.webp`],
  },
  {
    title: 'Spot DEX',
    subtitle: 'Built-in AMM with customizable fee tiers. Deep liquidity for seamless token swaps.',
    imgUrl: [`${CONFIG.site.basePath}/assets/images/home/bg1.webp`],
  },
  {
    title: 'DEX Aggregation',
    subtitle: 'Aggregate liquidity across multiple DEXs. Best pricing with minimal slippage.',
    imgUrl: [`${CONFIG.site.basePath}/assets/images/home/bg1.webp`],
  },
  {
    title: 'Prediction Markets',
    subtitle: 'On-chain prediction markets for any event. Create, trade, and settle transparently.',
    imgUrl: [`${CONFIG.site.basePath}/assets/images/home/bg1.webp`],
  },
];

