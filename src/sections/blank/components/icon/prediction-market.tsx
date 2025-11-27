'use client';

import type { ReactNode } from 'react';
import type { SvgIconProps } from '@mui/material/SvgIcon';

import SvgIcon from '@mui/material/SvgIcon';

// ----------------------------------------------------------------------

type PredictionMarketIconProps = Omit<SvgIconProps, 'color'> & {
  color?: string;
};

export function PredictionMarketIcon({ color = '#DCDCDC', sx, ...other }: PredictionMarketIconProps): ReactNode {
  return (
    <SvgIcon
      viewBox="0 0 46 46"
      sx={{
        width: 46,
        height: 46,
        ...sx,
      }}
      {...other}
    >
      <path
        opacity="0.12"
        d="M23 3.83398C25.517 3.83398 28.0094 4.32975 30.3348 5.29296C32.6602 6.25618 34.7731 7.66799 36.5529 9.44778C38.3327 11.2276 39.7445 13.3405 40.7077 15.6659C41.6709 17.9913 42.1667 20.4837 42.1667 23.0007L23 23.0007L23 3.83398Z"
        fill={color}
      />
      <path
        d="M22.9987 3.83398C25.5157 3.83398 28.0081 4.32975 30.3335 5.29296C32.6589 6.25618 34.7718 7.66798 36.5516 9.44778C38.3314 11.2276 39.7432 13.3405 40.7064 15.6659C41.6696 17.9913 42.1654 20.4837 42.1654 23.0007M22.9987 3.83398V23.0007M22.9987 3.83398C12.4132 3.83398 3.83203 12.4152 3.83203 23.0007C3.83203 33.5861 12.4132 42.1673 22.9987 42.1673C33.5842 42.1673 42.1654 33.5861 42.1654 23.0007M22.9987 3.83398C33.5842 3.83398 42.1654 12.4152 42.1654 23.0007M42.1654 23.0007L22.9987 23.0007M42.1654 23.0007C42.1654 26.0254 41.4495 29.0071 40.0763 31.7021C38.7031 34.3972 36.7116 36.7289 34.2646 38.5068L22.9987 23.0007"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </SvgIcon>
  );
}

