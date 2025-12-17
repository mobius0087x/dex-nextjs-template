import { Box, Divider, Grid, Stack, Typography } from '@mui/material';

import { textGradient } from 'src/theme/styles';

export function FeeReferral() {
  return (
    <Box>
      <Box
        component="span"
        sx={{
          ...textGradient(`to right, #FFFFFF 0%, #CAFC60 100%`),
          fontSize: { xs: '1.5rem', md: '2rem' },
          fontWeight: 'bold',
        }}
      >
        Fee & Referral Setting
      </Box>
      <Typography sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.2rem' } }}>
        Configure your DEX’s fee model and referral incentives
      </Typography>

      <Box sx={{ mt: { xs: 4, md: 6 } }}>
        <Typography
          variant="h6"
          color="primary"
          sx={{ mb: 2, fontSize: { xs: '1.3rem', md: '1.6rem' }, fontWeight: 600 }}
        >
          DEX fee configuration
        </Typography>

        <Grid container spacing={{ xs: 2, md: 3 }}>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                bgcolor: 'grey.900',
                borderRadius: 2,
                px: { xs: 2.5, md: 3 },
                py: { xs: 2.5, md: 3 },
              }}
            >
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2, fontSize: { xs: 12, md: 13 } }}
              >
                Taker fee · Market order cost
              </Typography>

              <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mb: 2 }}>
                <Typography
                  component="span"
                  sx={{
                    color: 'primary.main',
                    fontSize: { xs: '2rem', md: '2.2rem' },
                    fontWeight: 700,
                  }}
                >
                  7
                </Typography>
                <Typography
                  component="span"
                  color="text.secondary"
                  sx={{ fontSize: { xs: 16, md: 18 } }}
                >
                  bp
                </Typography>
              </Stack>

              <Typography variant="caption" color="text.secondary">
                Base benchmark:{' '}
                <Box component="span" sx={{ color: 'primary.main', fontWeight: 500 }}>
                  0.07%
                </Box>{' '}
                · Current setting:{' '}
                <Box component="span" sx={{ color: 'primary.main', fontWeight: 500 }}>
                  0.02%
                </Box>
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                bgcolor: 'grey.900',
                borderRadius: 2,
                px: { xs: 2.5, md: 3 },
                py: { xs: 2.5, md: 3 },
              }}
            >
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2, fontSize: { xs: 12, md: 13 } }}
              >
                Maker fee · Limit order liquidity
              </Typography>

              <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mb: 2 }}>
                <Typography
                  component="span"
                  sx={{
                    color: 'primary.main',
                    fontSize: { xs: '2rem', md: '2.2rem' },
                    fontWeight: 700,
                  }}
                >
                  3.5
                </Typography>
                <Typography
                  component="span"
                  color="text.secondary"
                  sx={{ fontSize: { xs: 16, md: 18 } }}
                >
                  bp
                </Typography>
              </Stack>

              <Typography variant="caption" color="text.secondary">
                Base benchmark:{' '}
                <Box component="span" sx={{ color: 'primary.main', fontWeight: 500 }}>
                  0.035%
                </Box>{' '}
                · Current setting:{' '}
                <Box component="span" sx={{ color: 'primary.main', fontWeight: 500 }}>
                  0.00%
                </Box>
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 2, maxWidth: 720, fontSize: { xs: 12, md: 13 } }}
        >
          Lower fees = More competitive DEX.<br /> Industry average: Taker 0.10%, Maker 0.05%. Your fees are below market rate.
        </Typography>
      </Box>

      <Divider sx={{ my: { xs: 4, md: 6 }, borderColor: 'grey.700' }} />

      <Box>
        <Typography
          variant="h6"
          color="primary"
          sx={{ mb: 2, fontSize: { xs: '1.3rem', md: '1.6rem' }, fontWeight: 600 }}
        >
          Default referral rates
        </Typography>

        <Grid container spacing={{ xs: 2, md: 3 }}>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                bgcolor: 'grey.900',
                borderRadius: 2,
                px: { xs: 2.5, md: 3 },
                py: { xs: 2.5, md: 3 },
              }}
            >
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2, fontSize: { xs: 12, md: 13 } }}
              >
                Referrer commission
              </Typography>

              <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mb: 2 }}>
                <Typography
                  component="span"
                  sx={{
                    color: 'primary.main',
                    fontSize: { xs: '2rem', md: '2.2rem' },
                    fontWeight: 700,
                  }}
                >
                  5
                </Typography>
                <Typography
                  component="span"
                  color="text.secondary"
                  sx={{ fontSize: { xs: 16, md: 18 } }}
                >
                  %
                </Typography>
              </Stack>

              <Typography variant="caption" color="text.secondary">
                Percentage of trading fees paid to the referrer.
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                bgcolor: 'grey.900',
                borderRadius: 2,
                px: { xs: 2.5, md: 3 },
                py: { xs: 2.5, md: 3 },
              }}
            >
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2, fontSize: { xs: 12, md: 13 } }}
              >
                Referee discount
              </Typography>

              <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mb: 2 }}>
                <Typography
                  component="span"
                  sx={{
                    color: 'primary.main',
                    fontSize: { xs: '2rem', md: '2.2rem' },
                    fontWeight: 700,
                  }}
                >
                  5
                </Typography>
                <Typography
                  component="span"
                  color="text.secondary"
                  sx={{ fontSize: { xs: 16, md: 18 } }}
                >
                  %
                </Typography>
              </Stack>

              <Typography variant="caption" color="text.secondary">
                Fee discount given to new users who sign up with a referral code.
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 2,  fontSize: { xs: 12, md: 13 } }}
        >
          Customize commission rates for both referrers and referees. Rates automatically increase based on trading volume and platform activity—rewarding your most active contributors with higher earnings.
        </Typography>
      </Box>
    </Box>
  );
}