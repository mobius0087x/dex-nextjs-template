'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { primary } from 'src/theme/core';

import { Iconify } from 'src/components/iconify';


// ----------------------------------------------------------------------

export function VercelConnection() {
  const [isConnected, setIsConnected] = useState(false);
  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Stack spacing={0.5}>
        <Typography 
          variant="h5"
          sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
        >
          Connect to Vercel
        </Typography>
        <Typography 
          variant="body1" 
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          Connect your Vercel account to enable automatic deployments from your GitHub repository.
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
                What is Vercel?
              </Typography>
              <Typography 
                variant="body1" 
                color="text.secondary"
                sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
              >
                Vercel is a cloud platform for hosting web applications with automatic SSL, CDN, and CI/CD.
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
                  <Iconify icon="dashicons:yes" color={primary.main} /> Automatic deployments on every commit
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
                  <Iconify icon="dashicons:yes" color={primary.main} /> Global CDN for fast loading worldwide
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
                  <Iconify icon="dashicons:yes" color={primary.main} /> Free SSL certificates and custom domains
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
                <Iconify icon="ri:vercel-fill" sx={{ mr: 1, width: { xs: 18, md: 20 }, height: { xs: 18, md: 20 } }} /> Connect Vercel Account
              </Button>
            </Box>

            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: { xs: 1.5, md: 2 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Don&apos;t have a Vercel account?
              </Typography>
              <Link 
                href="https://vercel.com/signup" 
                target="_blank" 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 1, 
                  mt: 1,
                  fontSize: { xs: '0.875rem', md: '1rem' },
                }}
              >
                Create free account on Vercel <Iconify icon="mdi:open-in-new" />
              </Link>
            </Box>

          </Stack>
          : <Stack spacing={{ xs: 2, md: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 }, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
              <Iconify icon="ri:vercel-fill" />
              <Stack>
                <Typography 
                  variant="h6"
                  sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
                >
                  Vercel Connected
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  Project created successfully
                </Typography>
              </Stack>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: { xs: 2, md: 4 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Project Details
              </Typography>
              <Stack spacing={{ xs: 1, md: 2 }} sx={{ mt: { xs: 1.5, md: 2 } }}>
                <Stack spacing={1} >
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
                      Project Name
                    </Typography>
                    <Typography 
                      variant="body1" 
                      color="text.main"
                      sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                    >
                      my-liberfi-dex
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
                      Project ID
                    </Typography>
                    <Typography 
                      variant="body1" 
                      color="text.main"
                      sx={{ 
                        fontSize: { xs: '0.75rem', md: '1rem' },
                        wordBreak: 'break-all',
                      }}
                    >
                      prj_u8zsax1ye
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
                </Stack>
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
                <Iconify icon="ri:vercel-fill" sx={{ mr: 1, width: { xs: 18, md: 20 }, height: { xs: 18, md: 20 } }} /> Deploy My DEX On Vercel
              </Button>
            </Box>
          </Stack>
        }
      </Box>
    </Stack>
  );
}