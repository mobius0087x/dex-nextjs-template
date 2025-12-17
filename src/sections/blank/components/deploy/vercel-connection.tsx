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
    <Stack spacing={4}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Connect to Vercel</Typography>
        <Typography variant="body1" color="text.secondary">Connect your Vercel account to enable automatic deployments from your GitHub repository.</Typography>
      </Stack>
      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: 4 }}>
        {!isConnected ?
          <Stack spacing={2}>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: 4 }}>
              <Typography variant="h6">What is Vercel?</Typography>
              <Typography variant="body1" color="text.secondary">Vercel is a cloud platform for hosting web applications with automatic SSL, CDN, and CI/CD.</Typography>
              <Stack spacing={0.5} sx={{ mt: 2 }}>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Iconify icon="dashicons:yes" color={primary.main} /> Automatic deployments on every commit</Typography>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Iconify icon="dashicons:yes" color={primary.main} /> Global CDN for fast loading worldwide</Typography>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Iconify icon="dashicons:yes" color={primary.main} /> Free SSL certificates and custom domains</Typography>
              </Stack>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 3 }}
                size="large"
                onClick={() => setIsConnected(true)}
              >
                <Iconify icon="ri:vercel-fill" sx={{ mr: 1 }} /> Connect Vercel Account
              </Button>
            </Box>

            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: 2 }}>
              <Typography variant="h6">Don&apos;t have a Vercel account?</Typography>
              <Link href="https://vercel.com/signup" target="_blank" sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>Create free account on Vercel <Iconify icon="mdi:open-in-new" /></Link>
            </Box>

          </Stack>
          : <Stack spacing={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Iconify icon="ri:vercel-fill" />
              <Stack>
                <Typography variant="h6">Vercel Connected</Typography>
                <Typography variant="body1" color="text.secondary">Project created successfully</Typography>
              </Stack>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: 4 }}>
              <Typography variant="h6">Project Details</Typography>
              <Stack spacing={2} sx={{ mt: 2 }}>
                <Stack spacing={1} >
                  <Box sx={{ bgcolor: 'grey.900', px: 2.5, py: 1.5, borderRadius: '10px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="body1" color="text.secondary">Project Name</Typography>
                    <Typography variant="body1" color="text.main">my-liberfi-dex</Typography>
                  </Box>
                  <Box sx={{ bgcolor: 'grey.900', px: 2.5, py: 1.5, borderRadius: '10px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="body1" color="text.secondary">Project ID</Typography>
                    <Typography variant="body1" color="text.main">prj_u8zsax1ye</Typography>
                  </Box>
                  <Box sx={{ bgcolor: 'grey.900', px: 2.5, py: 1.5, borderRadius: '10px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="body1" color="text.secondary">Repository</Typography>
                    <Typography variant="body1" color="text.main">johndoe/my-orderly-dex</Typography>
                  </Box>
                </Stack>
              </Stack>
              <Button variant="contained" color="primary" fullWidth sx={{ mt: 3 }} size="large" ><Iconify icon="ri:vercel-fill" sx={{ mr: 1 }} /> Deploy My DEX On Vercel</Button>
            </Box>
          </Stack>
        }
      </Box>
    </Stack>
  );
}