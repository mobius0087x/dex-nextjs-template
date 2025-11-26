'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function StepCampaignSettings() {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Select campaign settings
      </Typography>
      <Typography>
        For each ad campaign that you create, you can control how much you&apos;re willing to
        spend on clicks and conversions, which networks and geographical locations you want your
        ads to show on, and more.
      </Typography>
    </Box>
  );
}

