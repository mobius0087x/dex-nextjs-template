'use client';

import React, { useMemo } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';

import { useCopyToClipboard } from 'src/hooks/use-copy-to-clipboard';

import { grey, primary } from 'src/theme/core';
import { textGradient } from 'src/theme/styles';

import { Upload } from 'src/components/upload';
import { Iconify } from 'src/components/iconify';

import { BooksIcon } from './icon/books';
import { StarsIcon } from './icon/stars';
import { NetworkSelection } from './branding/network-selection';

import type { StepComponentProps } from '../types';

type TypeSelectionCardProps = {
  title: string;
  icon: React.ReactNode;
  selected?: boolean;
  supported?: boolean;
  onClick?: () => void;
  description?: string;
};

function BrandingCard({
  title,
  icon,
  selected = false,
  supported = true,
  onClick,
  description,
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
          <Stack spacing={4} direction="row" sx={{ alignItems: 'center' }}>
            {selectedIcon}
            <Stack direction="column" spacing={2}>
              <Typography
                variant="h4"
                sx={{
                  color: selected ? 'primary.main' : 'text.primary',
                  transition: 'color 0.3s ease',
                }}
              >
                {title}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                }}
              >
                {description}
              </Typography>
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

// ----------------------------------------------------------------------

const cardList = [
  {
    title: 'Deploy SWAP-DEX using preset configs',
    value: '1',
    icon: < BooksIcon />,
    supported: true,
    description: 'All parameters remain adjustable',
  },
  {
    title: 'Ctivate LiberAI for assisted generation',
    value: '2',
    icon: <StarsIcon />,
    supported: false,
    description: 'Accelerate your build process with AI'
  },
];


export function Branding({ formData, onFormDataChange, onValidationChange }: StepComponentProps) {
  const selectedValue = formData?.branding || '1';
  const { copy } = useCopyToClipboard();
  React.useEffect(() => {
    if (!formData?.branding) {
      onFormDataChange?.({ branding: '1' });
    }
    onValidationChange?.(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCardClick = (value: string) => {
    onFormDataChange?.({ branding: value });
    onValidationChange?.(true);
  };

  const handleDropSingleFile = React.useCallback(
    (acceptedFiles: File[]) => {
      const newFile = acceptedFiles[0];
      if (newFile) {
        onFormDataChange?.({ primaryLogo: newFile });
      }
    },
    [onFormDataChange]
  );


  return (
    <Box>
      <Box
        component="span"
        sx={{
          ...textGradient(`to right, #FFFFFF 0%, #CAFC60 100%`),
          fontWeight: 'bold',
          fontSize: { xs: '1.5rem', md: '2rem' },
        }}
      >
        Branding
      </Box>
      <Typography sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.2rem' } }}>
        Define how your project will appear across your generated DEX.
      </Typography>
      <Grid container spacing={4} sx={{ mt: 4 }}>
        {cardList.map((card, index) => (
          <Grid key={index} item xs={12} md={6}>
            <BrandingCard
              description={card.description}
              title={card.title}
              icon={card.icon}
              selected={selectedValue === card.value}
              supported={card.supported}
              onClick={() => handleCardClick(card.value)}
            />
          </Grid>
        ))}
      </Grid>
      <Stack component={Box} spacing={2} sx={{ mt: 6 }}>
        <Typography variant="h5">
          Settings (Optional)
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Customize your Project with following attributes. All fields are optional.
        </Typography>
      </Stack>

      <Stack spacing={1.5} sx={{ mt: 4 }}>
        <Typography variant="h5">
          DEX Display Name
        </Typography>
        <TextField
          fullWidth
          value={formData?.dexDisplayName || ''}
          placeholder="Enter display name for your DEX"
          onChange={(e) => onFormDataChange?.({ dexDisplayName: e.target.value })}
        />
        <Typography variant="body1" color="text.secondary">
          This name will appear in your DEX interface
        </Typography>
      </Stack>

      <Stack spacing={1.5} sx={{ mt: 4 }}>
        <Typography variant="h5">
          Primary Logo
        </Typography>
        <Upload value={formData?.primaryLogo || ''} onDrop={handleDropSingleFile} onDelete={() => onFormDataChange?.({ primaryLogo: null })} />
        <Stack />
      </Stack>

      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'stretch', gap: 6 }}>
        <Stack spacing={1} sx={{ width: '100%', display: 'flex' }}>
          <Typography variant="h5">
            Primary Brand Colors
          </Typography>
          <Box sx={{ display: 'flex', width: '100%', px: 3, py: 1.3, bgcolor: grey['800'], borderRadius: '10px', justifyContent: 'space-between', alignItems: 'center' }}>
            <Stack direction="row" spacing={1}>
              <Box sx={{ width: '20px', height: '20px', borderRadius: '100%', backgroundColor: 'primary.main' }} />
              <Typography variant="body1">
                Main brand color
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Typography variant="body1" color="text.secondary">
                {primary.main}
              </Typography>
              <IconButton onClick={() => copy(primary.main)}>
                <Iconify icon="mdi:content-copy" />
              </IconButton>
            </Stack>
          </Box>
        </Stack>
        <Stack spacing={1} sx={{ width: '100%', display: 'flex' }}>
          <Typography variant="h5">Slogan</Typography>
          <TextField
            fullWidth
            value={formData?.slogan || ''}
            placeholder="Enter slogan for your DEX"
            onChange={(e) => onFormDataChange?.({ slogan: e.target.value })}
          />
        </Stack>
      </Box>

      <NetworkSelection formData={formData} onFormDataChange={onFormDataChange} />
    </Box>
  );
}