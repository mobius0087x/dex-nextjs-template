'use client';

import React from 'react';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { SelectChangeEvent, Select } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';

// ----------------------------------------------------------------------

export function Radius() {
  const [radius, setRadius] = React.useState('button');
  const [borderNum, setBorderNum] = React.useState('12px');

  const handleRadiusChange = (event: SelectChangeEvent<string>) => {
    setRadius(event.target.value as string);
  };

  const handleBorderNumChange = (event: SelectChangeEvent<string>) => {
    setBorderNum(event.target.value as string);
  };
  return (
    <Stack spacing={3}>
      <Typography variant="body2" color="text.secondary">
        Border radius settings
      </Typography>

      <Stack>
        <Typography variant='h6'>Border Radius</Typography>
        <Select
          labelId="radius-select-label"
          id="radius-select"
          value={radius}
          onChange={handleRadiusChange}
          size='small'
        >
          <MenuItem value="button">Button</MenuItem>
          <MenuItem value="outline">Outline</MenuItem>
        </Select>
      </Stack>

      <Stack>
        <Typography variant='h6'>Border Num</Typography>
        <Select
          labelId="border-num-select-label"
          id="border-num-select"
          value={borderNum}
          onChange={handleBorderNumChange}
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

