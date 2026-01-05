'use client';

import React from 'react';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import MenuItem from '@mui/material/MenuItem';
import { SelectChangeEvent, Select } from '@mui/material';

// ----------------------------------------------------------------------

export function Fonts() {
  const [fontFamily, setFontFamily] = React.useState('Inter');
  const [fontSize, setFontSize] = React.useState('12');

  const handleFontFamilyChange = (event: SelectChangeEvent<string>) => {
    setFontFamily(event.target.value as string);
  };

  const handleFontSizeChange = (event: SelectChangeEvent<string>) => {
    setFontSize(event.target.value as string);
  };

  return (
    <Stack spacing={3}>
      <Typography variant="body2" color="text.secondary">
        Typography
      </Typography>
      <Stack>
        <Typography variant='h6'>Font Family</Typography>
        <Select
          labelId="font-family-select-label"
          id="font-family-select"
          value={fontFamily}
          onChange={handleFontFamilyChange}
          size='small'
        >
          <MenuItem value="Inter">Inter</MenuItem>
          <MenuItem value="Arial">Arial</MenuItem>
          <MenuItem value="Helvetica">Helvetica</MenuItem>
        </Select>
      </Stack>

      <Stack>
        <Typography variant='h6'>Font Size</Typography>
        <Select
          labelId="font-size-select-label"
          id="font-size-select"
          value={fontSize}
          onChange={handleFontSizeChange}
          size='small'
        >
          <MenuItem value="12">12</MenuItem>
          <MenuItem value="14">14</MenuItem>
          <MenuItem value="16">16</MenuItem>
        </Select>
      </Stack>
    </Stack>
  );
}

