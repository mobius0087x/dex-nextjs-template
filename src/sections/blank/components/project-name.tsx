'use client';

import { useRef, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { textGradient } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';

import type { StepComponentProps } from '../types';

// ----------------------------------------------------------------------

const DEX_NAMES = [
  'AuroraSwap',
  'NovaDEX',
  'ZenithFi',
  'PulseTrade',
  'NebulaDEX',
  'VortexSwap',
  'HorizonFi',
  'QuantumSwap',
  'EclipseDEX',
  'StellarSwap',
  'PhoenixDEX',
  'OrbitTrade',
  'PrismSwap',
  'ApexFi',
  'TitanDEX',
  'CatalystSwap',
  'FusionDEX',
  'VelocityFi',
  'GenesisSwap',
  'InfinityDEX',
  'OmegaTrade',
  'SpectrumSwap',
  'NexusFi',
  'CosmicDEX',
  'FluxSwap',
];

function getRandomName(currentName?: string): string {
  const available = DEX_NAMES.filter((n) => n !== currentName);
  return available[Math.floor(Math.random() * available.length)];
}

// ----------------------------------------------------------------------

export function ProjectName({
  formData,
  onFormDataChange,
  onValidationChange,
}: StepComponentProps) {
  const value = formData?.projectName || '';
  const isValid = value.trim().length > 0;
  const prevIsValidRef = useRef<boolean | undefined>(undefined);
  const onValidationChangeRef = useRef(onValidationChange);
  const initializedRef = useRef(false);

  useEffect(() => {
    onValidationChangeRef.current = onValidationChange;
  }, [onValidationChange]);

  // Default fill a random name on first mount
  useEffect(() => {
    if (!initializedRef.current && !formData?.projectName) {
      initializedRef.current = true;
      onFormDataChange?.({ projectName: getRandomName() });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (prevIsValidRef.current !== isValid) {
      prevIsValidRef.current = isValid;
      onValidationChangeRef.current?.(isValid);
    }
  }, [isValid]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    onFormDataChange?.({ projectName: newValue });
  };

  const handleRandomName = useCallback(() => {
    onFormDataChange?.({ projectName: getRandomName(value) });
  }, [onFormDataChange, value]);

  return (
    <Box>
      <Box
        component="span"
        sx={{
          ...textGradient(`to right, #FFFFFF 0%, #CAFC60 100%`),
          fontSize: { xs: '1.5rem', md: '2rem' },
          fontWeight: 'bold',
        }}
      >
        Project Name
      </Box>
      <Typography sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.2rem' } }}>
        Welcome to the Liberfi Creation Process! First, please give a name of your project.
      </Typography>
      <TextField
        fullWidth
        id="projectName"
        value={value}
        onChange={handleChange}
        color="primary"
        placeholder="Enter your project name"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Tooltip title="Random name">
                <IconButton onClick={handleRandomName} edge="end">
                  <Iconify icon="mdi:dice-multiple-outline" width={22} />
                </IconButton>
              </Tooltip>
            </InputAdornment>
          ),
        }}
        sx={{
          mt: 3,
          '& .MuiOutlinedInput-root': {
            '&.Mui-focused': {
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'primary.main',
              },
            },
          },
        }}
      />
    </Box>
  );
}