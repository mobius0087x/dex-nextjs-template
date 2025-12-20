import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
  OutlinedInput,
  InputAdornment,
  Link,
} from '@mui/material';

import { textGradient } from 'src/theme/styles';

export function Payment() {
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
        Create Your DEX
      </Box>
      <Typography sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.2rem' } }}>
        One-time payment to launch your DEX on the Orderly Network
      </Typography>

      <Box sx={{ mt: { xs: 6, md: 10 } }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'center' },
            gap: { xs: 2, md: 3 },
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: { xs: '1.4rem', md: '1.6rem' },
                fontWeight: 600,
              }}
            >
              DEX Creation Fee
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1.5, maxWidth: 520, fontSize: { xs: 15, md: 16 } }}
            >
              Includes smart contract deployment, frontend setup, and 1-year hosting.
            </Typography>
          </Box>

          <Stack
            spacing={0.5}
            alignItems={{ xs: 'flex-start', md: 'flex-end' }}
            sx={{ minWidth: 140 }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Typography
                sx={{
                  fontSize: { xs: '1.8rem', md: '2rem' },
                  fontWeight: 700,
                }}
              >
                1000
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  fontWeight: 600,
                }}
              >
                USDV
              </Typography>
            </Stack>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textDecoration: 'line-through', opacity: 0.5, fontSize: { xs: '1.2rem', md: '1.4rem' } }}
            >
              900
            </Typography>
          </Stack>
        </Box>

        {/* Referral code input row */}
        <Box sx={{ mt: { xs: 5, md: 6 } }}>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 1.5, fontSize: { xs: '1.05rem', md: '1.1rem' } }}
          >
            Referral Code (Optional)
          </Typography>
          <OutlinedInput
            id="referral-code"
            placeholder="Enter referral code for discount"
            fullWidth
            endAdornment={
              <InputAdornment position="end">
                <Button variant='outlined' color='primary' size='small'>
                  Verify
                </Button>
              </InputAdornment>
            }
          />
        </Box>
      </Box>

      <Divider sx={{ my: 6 }} />
      {/* Payment Summary */}
      <Box sx={{ mt: { xs: 2, md: 0 } }}>
        <Typography
          variant="h6"
          sx={{ mb: 3, fontSize: { xs: '1.35rem', md: '1.7rem' }, fontWeight: 600 }}
        >
          Payment Summary
        </Typography>

        <Card
          sx={{
            bgcolor: 'grey.900',
            borderRadius: 3,
            border: (theme) => `1px solid ${theme.palette.grey[800]}`,
          }}
        >
          <CardContent sx={{ px: { xs: 2, md: 6 }, py: { xs: 2, md: 4 } }}>
            <Stack 
              spacing={3} 
              sx={{ 
                border: '1px solid', 
                borderColor: 'grey.700', 
                borderRadius: 2, 
                p: { xs: 2, md: 4 },
              }}
            >
              <Stack 
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between" 
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={{ xs: 1, sm: 0 }}
              >
                <Typography
                  variant="body1"
                  color="text.primary"
                  sx={{ fontSize: { xs: 15, md: 16 } }}
                >
                  DEX Creation Fee
                </Typography>
                <Typography
                  variant="body1"
                  color="text.primary"
                  fontSize={{ xs: '1.5rem', md: '1.7rem' }}
                >
                  1000 USDV
                </Typography>
              </Stack>


              <Stack 
                spacing={1} 
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between" 
                alignItems={{ xs: 'flex-start', sm: 'center' }}
              >
                <Typography
                  variant="body2"
                  color="text.primary"
                  sx={{
                    textTransform: 'uppercase',
                    letterSpacing: 0.4,
                    fontSize: { xs: 13, md: 14 },
                    fontWeight: 700,
                  }}
                >
                  Total Payment
                </Typography>
                <Typography
                  sx={{
                    color: 'primary.main',
                    fontWeight: 700,
                    fontSize: { xs: '1.4rem', md: '1.8rem' },
                  }}
                >
                  1000 USDV
                </Typography>
              </Stack>
            </Stack>
            {/* Connected wallet + terms + button */}
            <Box sx={{ mt: { xs: 4, md: 5 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography
                  variant="body2"
                  color="text.primary"
                  sx={{ fontSize: { xs: 13, md: 14 } }}
                >
                  Connected as:
                </Typography>
                <Typography
                  variant="body2"
                  color="text.primary"
                  sx={{ fontSize: { xs: 13, md: 14 } }}
                >
                  0x742d...0bEb
                </Typography>
              </Box>

              <Stack spacing={3}>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      border: (theme) => `1px solid ${theme.palette.grey[700]}`,
                      mt: '2px',
                    }}
                  />
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontSize: { xs: 12, md: 13 } }}
                  >
                    I agree to the <Link href="/terms-of-service" color="primary" underline="hover">Terms of Service</Link> and understand that the creation fee is non-refundable. Staked funds can be withdrawn after 90 days.
                  </Typography>
                </Stack>

                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  fullWidth
                  sx={{
                    py: 1.8,
                    fontWeight: 600,
                    bgcolor: 'primary.main',
                    color: '#000',
                    borderRadius: 2,
                    '&:hover': {
                      bgcolor: 'primary.main',
                      opacity: 0.9,
                    },
                  }}
                >
                  Connect Wallet to Continue
                </Button>
              </Stack>
            </Box>

            <Box sx={{ mt: { xs: 4, md: 5 } }}>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  textAlign: { xs: 'left', md: 'center' },
                  fontSize: { xs: 13, md: 14 },
                }}
              >
                <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>
                  Secure payment via smart contract.
                </Box>{' '}
                Your funds are protected and transactions are transparent on-chain.
              </Typography>
            </Box>
            <Button fullWidth size='large' sx={{ mt: 4 }}>
              <Typography
                variant="body2"
                sx={{
                  textAlign: 'center',
                  color: 'primary.main',
                  fontSize: { xs: 13, md: 14 },
                }}
              >
                What happens after payment?
              </Typography>
            </Button>
          </CardContent>
        </Card>


      </Box>
    </Box>
  );
}