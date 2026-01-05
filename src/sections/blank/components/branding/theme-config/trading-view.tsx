'use client';

import React from 'react';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ColorItem } from './color-picker';

// ----------------------------------------------------------------------

export function TradingView() {
  const [buyColor, setBuyColor] = React.useState('#00CD52');
  const [sellColor, setSellColor] = React.useState('#FF4444');

  const handleBuyColorChange = (color: string) => {
    setBuyColor(color);
  };

  const handleSellColorChange = (color: string) => {
    setSellColor(color);
  };

  return (
    <Stack spacing={3}>
      <Typography variant="body2" color="text.secondary">
        TradingView settings
      </Typography>
      <Stack spacing={2}>
        <ColorItem
          key="buy"
          label="Up/Bull Color"
          subtitle="Rising price candles"
          value={buyColor}
          onChange={(color) => handleBuyColorChange(color)}
        />
        <ColorItem
          key="sell"
          label="Down/Bear Color"
          subtitle="Falling price candles"
          value={sellColor}
          onChange={(color) => handleSellColorChange(color)}
        />
      </Stack>
    </Stack>
  );
}

