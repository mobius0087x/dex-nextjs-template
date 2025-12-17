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

import type { StepComponentProps } from '../../types';

// ----------------------------------------------------------------------

export function ConnectGithub({ formData, onFormDataChange, onValidationChange }: StepComponentProps) {
  const [isConnected, setIsConnected] = useState(false);
  const repositoryName = formData?.repositoryName || '';
  
  const handleRepositoryNameChange = (value: string) => {
    onFormDataChange?.({ repositoryName: value });
    onValidationChange?.(value.trim().length > 0);
  };
  return (
    <Stack spacing={4}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Connect GitHub Accountb</Typography>
        <Typography variant="body1" color="text.secondary">Authorize Liberfi to access your GitHub account. We&apos;ll fork the DEX template repository to your account.</Typography>
      </Stack>
      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: 4 }}>
        {!isConnected ?
          <Stack spacing={2}>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: 4 }}>
              <Typography variant="h6">Why we need GitHub access?</Typography>
              <Stack spacing={0.5} sx={{ mt: 2 }}>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Iconify icon="dashicons:yes" color={primary.main} /> Fork the DEX template to your repository</Typography>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Iconify icon="dashicons:yes" color={primary.main} /> Create deployment webhooks</Typography>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Iconify icon="dashicons:yes" color={primary.main} /> Enable automatic updates and version control</Typography>
              </Stack>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 3 }}
                size="large"
                onClick={() => setIsConnected(true)}
              >
                <Iconify icon="mdi:github" sx={{ mr: 1 }} /> Authorize with GitHub
              </Button>
            </Box>

            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: 4 }}>
              <Typography variant="h6">Required in future steps</Typography>
              <Stack spacing={0.5} sx={{ mt: 2 }}>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  · An self-own GitHub Account
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  · A Vercel Account
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  · A fully controlled Wallet</Typography>
              </Stack>
            </Box>

          </Stack>
          : <Stack spacing={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Iconify icon="mdi:github" />
              <Stack>
                <Typography variant="h6">Connected as <Typography variant="h6" component="span" color="primary.main">@johndoe</Typography></Typography>
                <Typography variant="body1" color="text.secondary">GitHub account successfully authorized</Typography>
              </Stack>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: 4 }}>
              <Typography variant="h6">Repository Configuration</Typography>
              <Stack spacing={0.5} sx={{ mt: 2 }}>
                <Typography variant="body1" color="text.secondary">Repository Name </Typography>
                <TextField
                  fullWidth
                  placeholder="my-liberfi-dex"
                  value={repositoryName}
                  onChange={(e) => handleRepositoryNameChange(e.target.value)}
                />
                <Typography variant='body2' color="text.secondary">This will be created at: github.com/johndoe/my-orderly-dex</Typography>
              </Stack>
              <Button variant="contained" color="primary" fullWidth sx={{ mt: 3 }} size="large" ><Iconify icon="mdi:github" sx={{ mr: 1 }} /> Clone Your Repository to Your Github</Button>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: 2 }}>
              <Typography variant="h6">Repository Forked Successfully!</Typography>
              <Link href="https://github.com/xxx" target="_blank" sx={{ display: 'flex', alignItems: 'center', gap: 1 ,mt: 1}}>View on GitHub <Iconify icon="mdi:open-in-new" /></Link>
            </Box>
          </Stack>
        }


      </Box>
    </Stack>
  );
}