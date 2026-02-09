'use client';

import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { grey } from 'src/theme/core';

import { ColorPicker } from './color-picker';
import { LivePreview } from './live-preview';

import type { StepComponentProps } from '../../../types';

// ----------------------------------------------------------------------

export function ThemeConfig({ formData, onFormDataChange }: StepComponentProps) {
  return (
    <Stack spacing={1.5} sx={{ mt: 4 }}>
      <Typography
        variant="h5"
        sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
      >
        Theme Config
      </Typography>

      <Box
        sx={{
          width: '100%',
          p: { xs: 2, md: 3 },
          borderRadius: '10px',
          border: `1px solid ${grey['700']}`,
        }}
      >
        <Grid container spacing={{ xs: 2, md: 3 }}>
          <Grid item xs={12} md={6}>
            <ColorPicker formData={formData} onFormDataChange={onFormDataChange} />
          </Grid>
          <Grid item xs={12} md={6}>
            <LivePreview
              primary={formData?.themeConfig?.primary || '#94B62F'}
              primaryForeground={formData?.themeConfig?.primaryForeground || '#FFFFFF'}
              bullish={formData?.themeConfig?.bullish || '#00C853'}
              bearish={formData?.themeConfig?.bearish || '#FF1744'}
            />
          </Grid>
        </Grid>
      </Box>
    </Stack>
  );
}
