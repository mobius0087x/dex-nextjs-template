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

export function ConfigurePrivy({
  formData,
  onFormDataChange,
  onValidationChange,
}: StepComponentProps) {
  const privyAppId = (formData?.privyAppId as string) || '';
  const privyAppSecret = (formData?.privyAppSecret as string) || '';

  // Validate: both fields must be non-empty
  useEffect(() => {
    const isValid = privyAppId.trim().length > 0 && privyAppSecret.trim().length > 0;
    onValidationChange?.(isValid);
  }, [privyAppId, privyAppSecret, onValidationChange]);

  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Stack spacing={0.5}>
        <Typography variant="h5" sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}>
          Configure Privy Identity
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          Privy provides secure Web3 login experiences and seamless embedded wallets for your DEX.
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
              How to get your Privy credentials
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
                  01 / Register a Privy Account
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  Go to the{' '}
                  <Link href="https://dashboard.privy.io/" target="_blank" underline="always">
                    Privy Dashboard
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
                  02 / Create a New Project
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  In the Dashboard, click &quot;Create Project&quot; and obtain your App ID and App
                  Secret from Settings.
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
                  Paste the App ID and App Secret into the fields below. We will automatically
                  configure the login module for your DEX.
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
              Privy Credentials
            </Typography>

            <Stack spacing={3} sx={{ mt: { xs: 1.5, md: 2 } }}>
              <Stack spacing={0.5}>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  App ID
                </Typography>
                <TextField
                  fullWidth
                  placeholder="clxxxxxxxxxxxxxxxxxxx"
                  value={privyAppId}
                  onChange={(e) => onFormDataChange?.({ privyAppId: e.target.value })}
                  size="small"
                />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}
                >
                  Found in Privy Dashboard → Settings → General
                </Typography>
              </Stack>

              <Stack spacing={0.5}>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  App Secret
                </Typography>
                <TextField
                  fullWidth
                  type="password"
                  placeholder="••••••••••••••••••••••••"
                  value={privyAppSecret}
                  onChange={(e) => onFormDataChange?.({ privyAppSecret: e.target.value })}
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
              What is an Embedded Wallet?
            </Typography>
            <Link
              href="https://docs.privy.io/guide/react/wallets/embedded/overview"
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
