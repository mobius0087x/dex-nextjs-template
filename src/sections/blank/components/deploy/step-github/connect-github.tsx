'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { primary } from 'src/theme/core';

import { Iconify } from 'src/components/iconify';

import type { StepComponentProps } from '../../../types';

// ----------------------------------------------------------------------

export function ConnectGithub({ formData, onFormDataChange, onValidationChange }: StepComponentProps) {
  const [isConnected, setIsConnected] = useState(false);
  const repositoryName = formData?.repositoryName || '';
  
  const handleRepositoryNameChange = (value: string) => {
    onFormDataChange?.({ repositoryName: value });
    onValidationChange?.(value.trim().length > 0);
  };
  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Stack spacing={0.5}>
        <Typography 
          variant="h5"
          sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
        >
          Connect GitHub Accountb
        </Typography>
        <Typography 
          variant="body1" 
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          Authorize Liberfi to access your GitHub account. We&apos;ll fork the DEX template repository to your account.
        </Typography>
      </Stack>
      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: { xs: 2, md: 4 } }}>
        {!isConnected ?
          <Stack spacing={{ xs: 1.5, md: 2 }}>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: { xs: 2, md: 4 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Why we need GitHub access?
              </Typography>
              <Stack spacing={0.5} sx={{ mt: { xs: 1.5, md: 2 } }}>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  <Iconify icon="dashicons:yes" color={primary.main} /> Fork the DEX template to your repository
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  <Iconify icon="dashicons:yes" color={primary.main} /> Create deployment webhooks
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  <Iconify icon="dashicons:yes" color={primary.main} /> Enable automatic updates and version control
                </Typography>
              </Stack>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{ 
                  mt: { xs: 2, md: 3 },
                  fontSize: { xs: '0.875rem', md: '1rem' },
                  py: { xs: 1, md: 1.5 },
                }}
                size="medium"
                onClick={() => setIsConnected(true)}
              >
                <Iconify icon="mdi:github" sx={{ mr: 1, width: { xs: 18, md: 20 }, height: { xs: 18, md: 20 } }} /> Authorize with GitHub
              </Button>
            </Box>

            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: { xs: 2, md: 4 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Required in future steps
              </Typography>
              <Stack spacing={0.5} sx={{ mt: { xs: 1.5, md: 2 } }}>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  · An self-own GitHub Account
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  · A Vercel Account
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  · A fully controlled Wallet
                </Typography>
              </Stack>
            </Box>

          </Stack>
          : <Stack spacing={{ xs: 2, md: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 }, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
              <Iconify icon="mdi:github" />
              <Stack>
                <Typography 
                  variant="h6"
                  sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
                >
                  Connected as <Typography variant="h6" component="span" color="primary.main">@johndoe</Typography>
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  GitHub account successfully authorized
                </Typography>
              </Stack>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: { xs: 2, md: 4 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Repository Configuration
              </Typography>
              <Stack spacing={0.5} sx={{ mt: { xs: 1.5, md: 2 } }}>
                <Typography 
                  variant="body1" 
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  Repository Name 
                </Typography>
                <TextField
                  fullWidth
                  placeholder="my-liberfi-dex"
                  value={repositoryName}
                  onChange={(e) => handleRepositoryNameChange(e.target.value)}
                  size="small"
                />
                <Typography 
                  variant='body2' 
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}
                >
                  This will be created at: github.com/johndoe/my-orderly-dex
                </Typography>
              </Stack>
              <Button 
                variant="contained" 
                color="primary" 
                fullWidth 
                sx={{ 
                  mt: { xs: 2, md: 3 },
                  fontSize: { xs: '0.875rem', md: '1rem' },
                  py: { xs: 1, md: 1.5 },
                }} 
                size="medium"
              >
                <Iconify icon="mdi:github" sx={{ mr: 1, width: { xs: 18, md: 20 }, height: { xs: 18, md: 20 } }} /> Clone Your Repository to Your Github
              </Button>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: { xs: 1.5, md: 2 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Repository Forked Successfully!
              </Typography>
              <Link 
                href="https://github.com/xxx" 
                target="_blank" 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 1,
                  mt: 1,
                  fontSize: { xs: '0.875rem', md: '1rem' },
                }}
              >
                View on GitHub <Iconify icon="mdi:open-in-new" />
              </Link>
            </Box>
          </Stack>
        }


      </Box>
    </Stack>
  );
}