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

import type { StepComponentProps } from '../types';

// ----------------------------------------------------------------------

type TypeSelectionCardProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  buttons?: string[][];
  selected?: boolean;
  onClick?: () => void;
};

function TypeSelectionCard({
  title,
  description,
  icon,
  buttons,
  selected = false,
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
        border: selected
          ? `2px solid ${theme.palette.primary.main}`
          : `1px solid ${theme.vars.palette.divider}`,
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: theme.palette.primary.main,
        },
      }}
    >
      <CardActionArea onClick={onClick}>
        <CardContent>
          <Stack spacing={2} sx={{ alignItems: 'center' }}>
            <Typography
              variant="h4"
              sx={{
                color: selected ? 'primary.main' : 'text.primary',
                transition: 'color 0.3s ease',
                fontSize: { xs: '1.25rem', sm: '1.5rem', md: '2.125rem' },
                textAlign: 'center',
              }}
            >
              {title}
            </Typography>
            {selectedIcon}
            <Typography
              variant="body1"
              sx={{
                color: selected ? 'primary.main' : 'text.secondary',
                transition: 'color 0.3s ease',
                fontSize: { xs: '0.875rem', sm: '1rem' },
                textAlign: 'center',
              }}
            >
              {description}
            </Typography>
            {buttons && buttons.map((buttonRow, index) => (
              <Stack 
                key={index} 
                direction={{ xs: 'column', sm: 'row' }} 
                sx={{ width: '100%' }} 
                spacing={1}
              >
                {buttonRow.map((buttonText, btnIndex) => (
                  <Button
                    key={btnIndex}
                    fullWidth
                    size="medium"
                    variant="outlined"
                    disabled={!selected}
                    sx={{
                      borderColor: selected ? 'primary.main' : 'divider',
                      color: selected ? 'primary.main' : 'text.disabled',
                      whiteSpace: { xs: 'normal', sm: 'nowrap' },
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      fontSize: { xs: '0.75rem', sm: '0.875rem' },
                      px: { xs: 1, sm: 2 },
                      '&.Mui-disabled': {
                        borderColor: selected ? 'primary.main' : 'divider',
                        color: selected ? 'primary.main' : 'text.disabled',
                      },
                    }}
                  >
                    {buttonText}
                  </Button>
                ))}
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

// ----------------------------------------------------------------------

const cardList = [
  {
    title: 'DEX Creation',
    description: 'Available Components',
    value: 'dex',
    icon: <DexIcon />,
    buttons: [
      ['SWAP-DEX', 'PERP-DEX'],
      ['Launchpad', 'Prediction Market'],
      ['Referral', 'xStock'],
      ['More Functions...'],
    ],
  },
  {
    title: 'Trading Bot',
    description: 'Available Components',
    value: 'bot',
    icon: <BotIcon />,
    buttons: [
      ['Signal Channel', 'Twitter Tracking'],
      ['Referral', 'On-chain RedPacket'],
      ['Market Data Feed', 'Risk Control Engine'],
      ['More Functions...'],
    ],
  },
];


export function TypeSelection({ formData, onFormDataChange, onValidationChange }: StepComponentProps) {
  const selectedValue = formData?.typeSelection;

  const handleCardClick = (value: string) => {
    onFormDataChange?.({ typeSelection: value });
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
        Type Selection
      </Box>
      <Typography sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.2rem' } }}>
        And, for your project <Box component="span" sx={{ color: 'primary.main' }}>{formData?.projectName || '#ProjectName'}</Box>, choose the creation
        process that you want to build. More components are on its way, stay tuned...
      </Typography>
      <Grid container spacing={{ xs: 2, md: 4 }} sx={{ mt: { xs: 2, md: 4 } }}>
        {cardList.map((card, index) => (
          <Grid key={index} item xs={12} sm={6} md={4}>
            <TypeSelectionCard
              title={card.title}
              description={card.description}
              icon={card.icon}
              buttons={card.buttons}
              selected={selectedValue === card.value}
              onClick={() => handleCardClick(card.value)}
            />
          </Grid>
        ))}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ height: '100%' }}>
              <Stack spacing={2} sx={{ alignItems: 'center', height: '100%', justifyContent: 'center' }}>
                <Typography variant="h5">More Creation</Typography>
                <Typography variant="body1">Coming soon...</Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

