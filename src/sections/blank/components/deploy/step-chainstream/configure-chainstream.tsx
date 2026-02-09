'use client';

import { useEffect } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import type { StepComponentProps } from '../../../types';

// ----------------------------------------------------------------------

export function ConfigureChainStream({
  formData,
  onFormDataChange,
  onValidationChange,
}: StepComponentProps) {
  const clientId = (formData?.chainStreamClientId as string) || '';
  const clientSecret = (formData?.chainStreamClientSecret as string) || '';

  // Validate: both fields must be non-empty
  useEffect(() => {
    const isValid = clientId.trim().length > 0 && clientSecret.trim().length > 0;
    onValidationChange?.(isValid);
  }, [clientId, clientSecret, onValidationChange]);

  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Stack spacing={0.5}>
        <Typography variant="h5" sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}>
          Configure ChainStream
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          ChainStream powers the real-time market data and trading infrastructure for your DEX.
        </Typography>
      </Stack>

      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: { xs: 2, md: 4 } }}>
        <Stack spacing={{ xs: 1.5, md: 2 }}>
          {/* Operation Steps Guide */}
          <Box
            sx={{
              width: '100%',
              borderRadius: '10px',
              bgcolor: 'grey.800',
              p: { xs: 2, md: 4 },
            }}
          >
            <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
              How to get your ChainStream credentials
            </Typography>

            <Stack spacing={2} sx={{ mt: { xs: 1.5, md: 2 } }}>
              <Box
                sx={{
                  bgcolor: 'grey.900',
                  px: { xs: 1, md: 2.5 },
                  py: { xs: 1, md: 2.5 },
                  borderRadius: '10px',
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                }}
              >
                <Typography
                  variant="body1"
                  color="text.main"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  01 / Register a ChainStream Account
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  Go to the{' '}
                  <Link href="https://dex.chainstream.io" target="_blank" underline="always">
                    ChainStream Dashboard
                  </Link>{' '}
                  to create your developer account.
                </Typography>
              </Box>

              <Box
                sx={{
                  bgcolor: 'grey.900',
                  px: { xs: 1, md: 2.5 },
                  py: { xs: 1, md: 2.5 },
                  borderRadius: '10px',
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                }}
              >
                <Typography
                  variant="body1"
                  color="text.main"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  02 / Create an Application
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  In the Dashboard, create a new application and obtain your Client ID and Client
                  Secret from the application settings.
                </Typography>
              </Box>

              <Box
                sx={{
                  bgcolor: 'grey.900',
                  px: { xs: 1, md: 2.5 },
                  py: { xs: 1, md: 2.5 },
                  borderRadius: '10px',
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                }}
              >
                <Typography
                  variant="body1"
                  color="text.main"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  03 / Enter credentials below
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  Paste the Client ID and Client Secret into the fields below. We will automatically
                  configure the trading backend for your DEX.
                </Typography>
              </Box>
            </Stack>
          </Box>

          {/* Input Fields */}
          <Box
            sx={{
              width: '100%',
              borderRadius: '10px',
              bgcolor: 'grey.800',
              p: { xs: 2, md: 4 },
            }}
          >
            <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
              ChainStream Credentials
            </Typography>

            <Stack spacing={3} sx={{ mt: { xs: 1.5, md: 2 } }}>
              <Stack spacing={0.5}>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  Client ID
                </Typography>
                <TextField
                  fullWidth
                  placeholder="cs_xxxxxxxxxxxxxxxxxx"
                  value={clientId}
                  onChange={(e) => onFormDataChange?.({ chainStreamClientId: e.target.value })}
                  size="small"
                />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}
                >
                  Found in ChainStream Dashboard → Application → Settings
                </Typography>
              </Stack>

              <Stack spacing={0.5}>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  Client Secret
                </Typography>
                <TextField
                  fullWidth
                  type="password"
                  placeholder="••••••••••••••••••••••••"
                  value={clientSecret}
                  onChange={(e) => onFormDataChange?.({ chainStreamClientSecret: e.target.value })}
                  size="small"
                />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}
                >
                  Used for backend API authorization. Keep it strictly confidential.
                </Typography>
              </Stack>
            </Stack>
          </Box>

          {/* Info Box */}
          <Box
            sx={{
              width: '100%',
              borderRadius: '10px',
              border: '1px solid',
              borderColor: 'divider',
              p: { xs: 1.5, md: 2 },
            }}
          >
            <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
              What is ChainStream?
            </Typography>
            <Link
              href="https://docs.chainstream.io"
              target="_blank"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mt: 1,
                fontSize: { xs: '0.875rem', md: '1rem' },
              }}
            >
              Read the Technical Documentation <Iconify icon="mdi:open-in-new" />
            </Link>
          </Box>
        </Stack>
      </Box>
    </Stack>
  );
}
