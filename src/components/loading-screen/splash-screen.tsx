'use client';

import type { BackdropProps } from '@mui/material/Backdrop';

import Box from '@mui/material/Box';
import Portal from '@mui/material/Portal';
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

type Props = Omit<BackdropProps, 'open'> & {
  portal?: boolean;
};

export function SplashScreen({ portal = true, sx, ...other }: Props) {
  const content = (
    <Backdrop
      open
      sx={{
        zIndex: 9998,
        bgcolor: 'background.default',
        ...sx,
      }}
      {...other}
    >
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 120,
          height: 120,
        }}
      >
        {/* Rotating circular progress ring */}
        <CircularProgress
          variant="determinate"
          value={100}
          size={120}
          thickness={2}
          sx={{
            position: 'absolute',
            color: 'rgba(202, 252, 96, 0.2)',
            '& .MuiCircularProgress-circle': {
              strokeLinecap: 'round',
            },
          }}
        />
        <CircularProgress
          variant="indeterminate"
          size={120}
          thickness={2}
          sx={{
            position: 'absolute',
            color: 'rgba(202, 252, 96, 0.8)',
            '& .MuiCircularProgress-circle': {
              strokeLinecap: 'round',
            },
          }}
        />

        {/* Logo with pulse animation */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 80,
            height: 80,
            animation: 'pulse 2s ease-in-out infinite',
            '@keyframes pulse': {
              '0%, 100%': {
                transform: 'scale(1)',
                opacity: 1,
              },
              '50%': {
                transform: 'scale(1.1)',
                opacity: 0.9,
              },
            },
          }}
        >
          <Box
            component="img"
            src={`${CONFIG.site.basePath}/logo/logo-single.svg`}
            alt="Loading"
            sx={{
              width: 60,
              height: 60,
              filter: 'drop-shadow(0 0 20px rgba(202, 252, 96, 0.4))',
            }}
          />
        </Box>
      </Box>
    </Backdrop>
  );

  if (portal) {
    return <Portal>{content}</Portal>;
  }

  return content;
}
