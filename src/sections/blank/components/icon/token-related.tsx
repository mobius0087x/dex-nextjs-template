'use client';

import type { ReactNode } from 'react';
import type { SvgIconProps } from '@mui/material/SvgIcon';

import SvgIcon from '@mui/material/SvgIcon';

// ----------------------------------------------------------------------

type TokenRelatedIconProps = Omit<SvgIconProps, 'color'> & {
  color?: string;
};

export function TokenRelatedIcon({ color = '#DCDCDC', sx, ...other }: TokenRelatedIconProps): ReactNode {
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
        d="M30.6654 17.2507C30.6654 24.6605 24.6585 30.6673 17.2487 30.6673C16.6392 30.6673 16.0393 30.6267 15.4514 30.548C15.3727 29.9601 15.332 29.3601 15.332 28.7507C15.332 21.3408 21.3389 15.334 28.7487 15.334C29.3582 15.334 29.9581 15.3746 30.546 15.4533C30.6247 16.0412 30.6654 16.6412 30.6654 17.2507Z"
        fill={color}
      />
      <path
        d="M17.2487 30.6673C24.6585 30.6673 30.6654 24.6605 30.6654 17.2507C30.6654 9.84083 24.6585 3.83398 17.2487 3.83398C9.83888 3.83398 3.83203 9.84083 3.83203 17.2507C3.83203 24.6605 9.83888 30.6673 17.2487 30.6673Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M28.7487 42.1673C36.1585 42.1673 42.1654 36.1605 42.1654 28.7507C42.1654 21.3408 36.1585 15.334 28.7487 15.334C21.3389 15.334 15.332 21.3408 15.332 28.7507C15.332 36.1605 21.3389 42.1673 28.7487 42.1673Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </SvgIcon>
  );
}

