'use client';

import { useRef, useEffect } from 'react';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { textGradient } from 'src/theme/styles';

import type { StepComponentProps } from '../types';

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

  useEffect(() => {
    onValidationChangeRef.current = onValidationChange;
  }, [onValidationChange]);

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