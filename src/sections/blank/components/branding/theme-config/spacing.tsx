'use client';

import React from 'react';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { SelectChangeEvent, Select } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
// ----------------------------------------------------------------------

export function Spacing() {
  const [spacing, setSpacing] = React.useState('custom');
  const [spacingNum, setSpacingNum] = React.useState('12px');

  const handleSpacingChange = (event: SelectChangeEvent<string>) => {
    setSpacing(event.target.value as string);
  };

  const handleSpacingNumChange = (event: SelectChangeEvent<string>) => {
    setSpacingNum(event.target.value as string);
  };

    return (
    <Stack spacing={3}>
      <Typography variant="body2" color="text.secondary">
        Spacing settings
      </Typography>
      <Stack>
        <Typography variant='h6'>Spacing</Typography>
        <Select
          labelId="spacing-select-label"
          id="spacing-select"
          value={spacing}
          onChange={handleSpacingChange}
          size='small'
        >
          <MenuItem value="custom">Custom</MenuItem>
        </Select>
      </Stack>

      <Stack>
        <Typography variant='h6'>Spacing Num</Typography>
        <Select
          labelId="spacing-num-select-label"
          id="spacing-num-select"
          value={spacingNum}
          onChange={handleSpacingNumChange}
          size='small'
        >
          <MenuItem value="12px">12px</MenuItem>
          <MenuItem value="14px">14px</MenuItem>
          <MenuItem value="16px">16px</MenuItem>
        </Select>
      </Stack>
    </Stack>
  );
}

