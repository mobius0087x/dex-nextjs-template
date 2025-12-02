'use client';

import React, { useMemo } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

import { textGradient } from 'src/theme/styles';

import { DexIcon } from './icon/dex';
import { BotIcon } from './icon/bot';
import { SwapDexIcon } from './icon/swap-dex';
import { PerpDexIcon } from './icon/perp-dex';
import { LaunchpadIcon } from './icon/launchpad';
import { TokenRelatedIcon } from './icon/token-related';
import { PredictionMarketIcon } from './icon/prediction-market';
import { XStocksIcon } from './icon/xStocks';

import type { StepComponentProps } from '../types';

// ----------------------------------------------------------------------

type TypeSelectionCardProps = {
  title: string;
  icon: React.ReactNode;
  selected?: boolean;
  supported?: boolean;
  onClick?: () => void;
};

function ComponentsSelectionCard({
  title,
  icon,
  selected = false,
  supported = true,
  onClick,
}: TypeSelectionCardProps) {
  const theme = useTheme();
  const primaryColor = theme.palette.primary.main;

  const selectedIcon = useMemo(() => {
    if (selected && React.isValidElement(icon)) {
      return React.cloneElement(icon as React.ReactElement, { color: primaryColor });
    }
    return icon;
  }, [icon, selected, primaryColor]);

  return (
    <Card
      sx={{
        position: 'relative',
        border: selected
          ? `2px solid ${theme.palette.primary.main}`
          : `1px solid ${theme.vars.palette.divider}`,
        transition: 'all 0.3s ease',
        opacity: supported ? 1 : 0.6,
        '&:hover': {
          borderColor: supported ? theme.palette.primary.main : theme.vars.palette.divider,
        },
      }}
    >
      {!supported && (
        <Box
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 1,
            px: 1,
            py: 0.5,
            borderRadius: 1,
          }}
        >
          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
            Coming soon...
          </Typography>
        </Box>
      )}
      <CardActionArea onClick={supported ? onClick : undefined} disabled={!supported}>
        <CardContent>
          <Stack spacing={2} sx={{ alignItems: 'center' }}>
            {selectedIcon}
            <Typography
              variant="h4"
              sx={{
                color: selected ? 'primary.main' : 'text.primary',
                transition: 'color 0.3s ease',
              }}
            >
              {title}
            </Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

// ----------------------------------------------------------------------

const cardList = [
  {
    title: 'SWAP-DEX',
    value: '1',
    icon: <SwapDexIcon />,
    supported: true,
  },
  {
    title: 'PERP-DEX',
    value: '2',
    icon: <PerpDexIcon />,
    supported: false,
  },
  {
    title: 'Launchpad',
    value: '3',
    icon: <LaunchpadIcon />,
    supported: false,
  },
  {
    title: 'Token-Related',
    value: '4',
    icon: <TokenRelatedIcon />,
    supported: false,
  },
  {
    title: 'Prediction Market',
    value: '5',
    icon: <PredictionMarketIcon />,
    supported: false,
  },
  {
    title: 'xStocks',
    value: '6',
    icon: <XStocksIcon />,
    supported: false,
  },
];


export function ComponentsSelection({ formData, onFormDataChange, onValidationChange }: StepComponentProps) {
  const selectedValue = formData?.componentsSelection || '1';

  React.useEffect(() => {
    if (!formData?.componentsSelection) {
      onFormDataChange?.({ componentsSelection: '1' });
    }
    onValidationChange?.(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCardClick = (value: string) => {
    onFormDataChange?.({ componentsSelection: value });
    onValidationChange?.(true);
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
        Components Selection
      </Box>
      <Typography sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.2rem' } }}>
        And, for your project <Box component="span" sx={{ color: 'primary.main' }}>{formData?.projectName || '#ProjectName'}</Box>, choose the component that you want to include in your project. More components are on its way, stay tuned..
      </Typography>
      <Grid container spacing={4} sx={{ mt: 4 }}>
        {cardList.map((card, index) => (
          <Grid key={index} item xs={6} md={4}>
            <ComponentsSelectionCard
              title={card.title}
              icon={card.icon}
              selected={selectedValue === card.value}
              supported={card.supported}
              onClick={() => handleCardClick(card.value)}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

