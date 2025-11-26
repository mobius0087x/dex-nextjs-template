'use client';

import type { ReactNode } from 'react';
import type { SvgIconProps } from '@mui/material/SvgIcon';

import { useMemo } from 'react';

import SvgIcon from '@mui/material/SvgIcon';

// ----------------------------------------------------------------------

type DexIconProps = Omit<SvgIconProps, 'color'> & {
  color?: string;
};

export function DexIcon({ color = '#DCDCDC', sx, ...other }: DexIconProps): ReactNode {
  const uniqueId = useMemo(() => `dex-icon-${Math.random().toString(36).substr(2, 9)}`, []);

  const gradientColor1 = color;
  const gradientColor2 = `${color}1A`; // 10% opacity in hex

  return (
    <SvgIcon
      viewBox="0 0 80 80"
      sx={{
        width: 80,
        height: 80,
        ...sx,
      }}
      {...other}
    >
      <path
        d="M21.3929 60.7672C27.5663 60.7672 32.5709 51.2459 32.5709 39.5008C32.5709 27.7557 27.5663 18.2344 21.3929 18.2344C15.2194 18.2344 10.2148 27.7557 10.2148 39.5008C10.2148 51.2459 15.2194 60.7672 21.3929 60.7672Z"
        fill={`url(#paint0_linear_${uniqueId})`}
        fillOpacity="0.5"
      />
      <path
        d="M35 66C42.732 66 49 54.1355 49 39.5C49 24.8645 42.732 13 35 13C27.268 13 21 24.8645 21 39.5C21 54.1355 27.268 66 35 66Z"
        fill={`url(#paint1_linear_${uniqueId})`}
        fillOpacity="0.5"
      />
      <path
        d="M51 72C60.3888 72 68 57.4492 68 39.5C68 21.5507 60.3888 7 51 7C41.6112 7 34 21.5507 34 39.5C34 57.4492 41.6112 72 51 72Z"
        fill={`url(#paint2_linear_${uniqueId})`}
        fillOpacity="0.5"
      />
      <path
        d="M70.6865 33.082C71.0764 32.6914 71.7095 32.6905 72.1006 33.0801L78.665 39.6201L72.3438 45.918C71.9525 46.3077 71.3195 46.3063 70.9297 45.915C70.5402 45.5238 70.5415 44.8907 70.9326 44.501L75.1719 40.2773H2C1.44772 40.2773 1 39.8296 1 39.2773C1.00016 38.7252 1.44781 38.2773 2 38.2773H74.4844L70.6885 34.4961C70.2976 34.1063 70.2969 33.4732 70.6865 33.082Z"
        fill={`url(#paint3_linear_${uniqueId})`}
      />
      <defs>
        <linearGradient
          id={`paint0_linear_${uniqueId}`}
          x1="9.09704"
          y1="43.9146"
          x2="33.3161"
          y2="43.9146"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={gradientColor1} />
          <stop offset="1" stopColor={gradientColor2} stopOpacity="0.1" />
        </linearGradient>
        <linearGradient
          id={`paint1_linear_${uniqueId}`}
          x1="19.6"
          y1="45"
          x2="49.9333"
          y2="45"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={gradientColor1} />
          <stop offset="1" stopColor={gradientColor2} stopOpacity="0.1" />
        </linearGradient>
        <linearGradient
          id={`paint2_linear_${uniqueId}`}
          x1="32.3"
          y1="46.2453"
          x2="69.1333"
          y2="46.2453"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={gradientColor1} />
          <stop offset="1" stopColor={gradientColor2} stopOpacity="0.1" />
        </linearGradient>
        <linearGradient
          id={`paint3_linear_${uniqueId}`}
          x1="1"
          y1="39.4995"
          x2="78.665"
          y2="39.4995"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={gradientColor1} />
          <stop offset="1" stopColor={gradientColor1} stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </SvgIcon>
  );
}
