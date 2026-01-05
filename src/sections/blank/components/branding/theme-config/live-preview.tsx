'use client';

import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { grey } from 'src/theme/core';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function LivePreview() {
  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        p: { xs: 2, md: 3 },
        borderRadius: 2,
        bgcolor: grey['900'],
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack direction="row" spacing={1} alignItems="center">
            <Iconify icon="solar:eye-bold" width={20} />
            <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.125rem' } }}>
              Live Preview
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}>
            Changes apply in real-time
          </Typography>
        </Stack>
        <Box
          sx={{
            flex: 1,
            minHeight: { xs: 300, md: 400 },
            borderRadius: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Preview area
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}

