'use client';

import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { grey } from 'src/theme/core';

import type { StepComponentProps } from '../../../types';

// ----------------------------------------------------------------------

interface ColorItemProps {
  label: string;
  subtitle: string;
  value: string;
  onChange: (color: string) => void;
}

export function ColorItem({ label, subtitle, value, onChange }: ColorItemProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <Box
      onClick={handleClick}
      sx={{
        position: 'relative',
        bgcolor: grey['900'],
        borderRadius: 2,
        cursor: 'pointer',
        transition: 'background-color 0.2s',
        '&:hover': {
          bgcolor: grey['800'],
        },
      }}
    >
      {/* Hidden native color input */}
      <input
        ref={inputRef}
        type="color"
        value={value}
        onChange={handleColorChange}
        style={{
          position: 'absolute',
          width: 0,
          height: 0,
          opacity: 0,
          pointerEvents: 'none',
        }}
      />
      <Box sx={{ p: { xs: 1.5, sm: 2 } }}>
        <Stack
          direction="row"
          spacing={{ xs: 1.5, sm: 2 }}
          sx={{ alignItems: 'center' }}
        >
          <Box
            sx={{
              width: { xs: 40, sm: 48 },
              height: { xs: 40, sm: 48 },
              flexShrink: 0,
              borderRadius: 1,
              bgcolor: value,
              border: `1px solid ${grey['700']}`,
            }}
          />
          <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                fontSize: { xs: '0.875rem', sm: '1rem' },
              }}
            >
              {label}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {subtitle}
            </Typography>
          </Stack>
          <Typography variant="subtitle1" sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}>
            {value.toUpperCase()}
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------

const DEFAULT_COLORS = {
  primary: '#94B62F',
  primaryForeground: '#FFFFFF',
  bullish: '#00C853',
  bearish: '#FF1744',
};

export function ColorPicker({ formData, onFormDataChange }: StepComponentProps) {
  const primary = formData?.themeConfig?.primary || DEFAULT_COLORS.primary;
  const primaryForeground = formData?.themeConfig?.primaryForeground || DEFAULT_COLORS.primaryForeground;
  const bullish = formData?.themeConfig?.bullish || DEFAULT_COLORS.bullish;
  const bearish = formData?.themeConfig?.bearish || DEFAULT_COLORS.bearish;

  const handleColorChange = (key: string, color: string) => {
    onFormDataChange?.({
      themeConfig: {
        ...formData?.themeConfig,
        [key]: color,
      },
    });
  };

  return (
    <Stack spacing={2}>
      <ColorItem
        label="Primary"
        subtitle="Main brand color"
        value={primary}
        onChange={(color) => handleColorChange('primary', color)}
      />
      <ColorItem
        label="Primary Foreground"
        subtitle="Text color on primary background"
        value={primaryForeground}
        onChange={(color) => handleColorChange('primaryForeground', color)}
      />
      <ColorItem
        label="Bullish"
        subtitle="Bullish / buy color"
        value={bullish}
        onChange={(color) => handleColorChange('bullish', color)}
      />
      <ColorItem
        label="Bearish"
        subtitle="Bearish / sell color"
        value={bearish}
        onChange={(color) => handleColorChange('bearish', color)}
      />
    </Stack>
  );
}
