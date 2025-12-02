'use client';

import type { ReactNode } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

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
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          onClick={handleNext}
          disabled={!canContinue}
          sx={{ mt: 1, mr: 1 }}
          color="primary"
        >
          {isLast ? 'Finish' : 'Continue'}
        </Button>
        <Button disabled={isFirst} onClick={onBack} sx={{ mt: 1, mr: 1 }} variant="outlined">
          Back
        </Button>
      </Box>
    </Box>
  );
}

