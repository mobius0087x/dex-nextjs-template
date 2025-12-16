'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { primary } from 'src/theme/core';
import { LinearProgress } from '@mui/material';

import { Iconify } from 'src/components/iconify';

import type { StepComponentProps } from '../../types';

// ----------------------------------------------------------------------

export function DeployDex() {
  const [isConnected, setIsConnected] = useState(false);


  return (
    <Stack spacing={4}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Deploy Your DEX</Typography>
        <Typography variant="body1" color="text.secondary">Everything is ready! Click the button below to start the deployment process.</Typography>
      </Stack>
      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: 4 }}>
        {!isConnected ?
          <Stack spacing={2}>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: 4 }}>
              <Typography variant="h6">Deployment Summary</Typography>
              <Stack spacing={1} sx={{ mt: 2 }}>
                <Box sx={{ bgcolor: 'grey.900', px: 2.5, py: 1.5, borderRadius: '10px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1" color="text.secondary">DEX Config</Typography>
                  <Button variant='text' color="primary" size="small">Done</Button>
                </Box>
                <Box sx={{ bgcolor: 'grey.900', px: 2.5, py: 1.5, borderRadius: '10px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1" color="text.secondary">Payment</Typography>
                  <Button variant="text" color="primary" size="small">Done</Button>
                </Box>
                <Box sx={{ bgcolor: 'grey.900', px: 2.5, py: 1.5, borderRadius: '10px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1" color="text.secondary">Repository</Typography>
                  <Typography variant="body1" color="text.main">johndoe/my-orderly-dex</Typography>
                </Box>
                <Box sx={{ bgcolor: 'grey.900', px: 2.5, py: 1.5, borderRadius: '10px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1" color="text.secondary">Platform</Typography>
                  <Typography variant="body1" color="text.main">Vercel</Typography>
                </Box>
                <Box sx={{ bgcolor: 'grey.900', px: 2.5, py: 1.5, borderRadius: '10px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1" color="text.secondary">Owner</Typography>
                  <Typography variant="body1" color="text.main">0x742d...0bEb</Typography>
                </Box>
              </Stack>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 3 }}
                size="large"
                onClick={() => setIsConnected(true)}
              >
                <Iconify icon="lucide:rocket" sx={{ mr: 1 }} /> Start Deployment
              </Button>
            </Box>

            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: 4 }}>
              <Typography variant="h6">What will happen</Typography>
              <Stack spacing={0.5} sx={{ mt: 2 }}>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  · Install project dependencies
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  · Build and compile smart contracts
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  · Optimize frontend assets</Typography>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  · Deploy to Vercel CDN</Typography>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  · Configure SSL and domain</Typography>
              </Stack>
            </Box>

          </Stack>
          : <Stack spacing={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Stack>
                <Typography variant="h6">Deploy Your DEX</Typography>
                <Typography variant="body1" color="text.secondary">Everything is ready! Click the button below to start the deployment process.</Typography>
              </Stack>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <Stack spacing={3} sx={{ mb: 7, mt: 8 }} alignItems="center">
                <Iconify icon="bx:rocket" width={100} height={100} color={primary.main} />
                <Stack spacing={0.5} alignItems="center">
                  <Typography variant="h6">Deploying Your DEX</Typography>
                  <Typography variant="body1" color="text.secondary">Deploying to Vercel...</Typography>
                </Stack>
              </Stack>
              <Stack sx={{ width: '100%' }} spacing={1}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body1" color="text.secondary">Progress</Typography>
                  <Typography variant="body1" color="text.main">50%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={50} />
              </Stack>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Iconify icon="material-symbols:info-outline" width={20} height={20} color={primary.main} />
                <Typography color="primary.main">The entire process takes approximately 5-7 minutes. Please don&apos;t close this page.</Typography>
              </Stack>
            </Box>
          </Stack>
        }


      </Box>
    </Stack>
  );
}