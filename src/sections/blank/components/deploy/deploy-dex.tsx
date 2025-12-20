'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { LinearProgress } from '@mui/material';
import Typography from '@mui/material/Typography';

import { primary } from 'src/theme/core';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function DeployDex() {
  const [isConnected, setIsConnected] = useState(false);


  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Stack spacing={0.5}>
        <Typography 
          variant="h5"
          sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
        >
          Deploy Your DEX
        </Typography>
        <Typography 
          variant="body1" 
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          Everything is ready! Click the button below to start the deployment process.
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
                Deployment Summary
              </Typography>
              <Stack spacing={1} sx={{ mt: { xs: 1.5, md: 2 } }}>
                <Box sx={{ 
                  bgcolor: 'grey.900', 
                  px: { xs: 1.5, md: 2.5 }, 
                  py: { xs: 1, md: 1.5 }, 
                  borderRadius: '10px', 
                  width: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 0.5, sm: 0 },
                }}>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    DEX Config
                  </Typography>
                  <Button variant='text' color="primary" size="small">Done</Button>
                </Box>
                <Box sx={{ 
                  bgcolor: 'grey.900', 
                  px: { xs: 1.5, md: 2.5 }, 
                  py: { xs: 1, md: 1.5 }, 
                  borderRadius: '10px', 
                  width: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 0.5, sm: 0 },
                }}>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Payment
                  </Typography>
                  <Button variant="text" color="primary" size="small">Done</Button>
                </Box>
                <Box sx={{ 
                  bgcolor: 'grey.900', 
                  px: { xs: 1.5, md: 2.5 }, 
                  py: { xs: 1, md: 1.5 }, 
                  borderRadius: '10px', 
                  width: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 0.5, sm: 0 },
                }}>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Repository
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.main"
                    sx={{ 
                      fontSize: { xs: '0.875rem', md: '1rem' },
                      wordBreak: 'break-all',
                    }}
                  >
                    johndoe/my-orderly-dex
                  </Typography>
                </Box>
                <Box sx={{ 
                  bgcolor: 'grey.900', 
                  px: { xs: 1.5, md: 2.5 }, 
                  py: { xs: 1, md: 1.5 }, 
                  borderRadius: '10px', 
                  width: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 0.5, sm: 0 },
                }}>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Platform
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.main"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Vercel
                  </Typography>
                </Box>
                <Box sx={{ 
                  bgcolor: 'grey.900', 
                  px: { xs: 1.5, md: 2.5 }, 
                  py: { xs: 1, md: 1.5 }, 
                  borderRadius: '10px', 
                  width: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 0.5, sm: 0 },
                }}>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Owner
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.main"
                    sx={{ 
                      fontSize: { xs: '0.875rem', md: '1rem' },
                      wordBreak: 'break-all',
                    }}
                  >
                    0x742d...0bEb
                  </Typography>
                </Box>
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
                <Iconify icon="lucide:rocket" sx={{ mr: 1, width: { xs: 18, md: 20 }, height: { xs: 18, md: 20 } }} /> Start Deployment
              </Button>
            </Box>

            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: { xs: 2, md: 4 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                What will happen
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
                  · Install project dependencies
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
                  · Build and compile smart contracts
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
                  · Optimize frontend assets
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
                  · Deploy to Vercel CDN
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
                  · Configure SSL and domain
                </Typography>
              </Stack>
            </Box>

          </Stack>
          : <Stack spacing={{ xs: 2, md: 3 }}>
            <Box sx={{ 
              width: '100%', 
              borderRadius: '10px', 
              bgcolor: 'grey.800', 
              p: { xs: 2, md: 4 }, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              <Stack spacing={3} sx={{ mb: { xs: 4, md: 7 }, mt: { xs: 4, md: 8 } }} alignItems="center">
                <Iconify icon="bx:rocket" width={100} height={100} color={primary.main} />
                <Stack spacing={0.5} alignItems="center">
                  <Typography 
                    variant="h6"
                    sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
                  >
                    Deploying Your DEX
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Deploying to Vercel...
                  </Typography>
                </Stack>
              </Stack>
              <Stack sx={{ width: '100%' }} spacing={1}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Progress
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.main"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    50%
                  </Typography>
                </Box>
                <LinearProgress variant="determinate" value={50} />
              </Stack>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: { xs: 1.5, md: 2 } }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
                <Iconify icon="material-symbols:info-outline" width={20} height={20} color={primary.main} />
                <Typography 
                  color="primary.main"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  The entire process takes approximately 5-7 minutes. Please don&apos;t close this page.
                </Typography>
              </Stack>
            </Box>
          </Stack>
        }


      </Box>
    </Stack>
  );
}