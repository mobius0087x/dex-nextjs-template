'use client';

import type { ReactNode } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks/use-router';

import { varAlpha } from 'src/theme/styles';

// ----------------------------------------------------------------------

type StepContentItemProps = {
  children: ReactNode;
  isFirst: boolean;
  isLast: boolean;
  onNext: () => void;
  onBack: () => void;
  canContinue?: boolean;
};

export function StepContentItem({
  children,
  isFirst,
  isLast,
  onNext,
  onBack,
  canContinue = true,
}: StepContentItemProps) {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleNext = () => {
    if (isLast) {
      router.push(paths.dashboard.data);
    } else {
      onNext();
    }
  };

  return (
    <Box
      sx={{
        mt: 5,
        width: 1,
        borderRadius: 2,
        px: { xs: 2, md: 10 },
        py: { xs: 2, md: 5 },
        bgcolor: (theme) => varAlpha(theme.vars.palette.grey['500Channel'], 0.04),
        border: (theme) => `dashed 1px ${theme.vars.palette.divider}`,
      }}
    >
      {children}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 2, sm: 1 }}
        sx={{ 
          mt: 4, 
          justifyContent: 'flex-end',
          width: '100%',
        }}
      >
        <Button
          variant="contained"
          onClick={handleNext}
          disabled={!canContinue}
          sx={{ 
            order: { xs: 1, sm: 2 },
            width: { xs: '100%', sm: 'auto' },
          }}
          color="primary"
          fullWidth={isMobile}
        >
          {isLast ? 'Finish' : 'Continue'}
        </Button>
        <Button 
          disabled={isFirst} 
          onClick={onBack} 
          sx={{ 
            order: { xs: 2, sm: 1 },
            width: { xs: '100%', sm: 'auto' },
          }} 
          variant="outlined"
          fullWidth={isMobile}
        >
          Back
        </Button>
      </Stack>
    </Box>
  );
}

