'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import type { StepComponentProps } from '../types';

// ----------------------------------------------------------------------

export function StepCreateAd({ formData, onFormDataChange, onValidationChange }: StepComponentProps) {
  // const isValid = true;

  // useEffect(() => {
  //   onValidationChange?.(isValid);
  // }, [isValid, onValidationChange]);

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Create an ad
      </Typography>
      <Typography>
        Try out different ad text to see what brings in the most customers, and learn how to
        enhance your ads using features like ad extensions. If you run into any problems with
        your ads, find out how to tell if they&apos;re running and how to resolve approval
        issues.
      </Typography>
    </Box>
  );
}

