'use client';

import React, { useRef, useMemo, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import InputAdornment from '@mui/material/InputAdornment';
import CardActionArea from '@mui/material/CardActionArea';

import { textGradient } from 'src/theme/styles';

import { Upload } from 'src/components/upload';
import { Iconify } from 'src/components/iconify';

import { BooksIcon } from '../icon/books';
import { StarsIcon } from '../icon/stars';
import { LogoPicker } from './logo-picker';
import { ComingSoonBadge } from '../coming-soon-badge';
// import { NetworkSelection } from './network-selection';
import { ThemeConfig } from './theme-config/theme-config';

import type { StepComponentProps } from '../../types';

// ----------------------------------------------------------------------

const DEX_SLOGANS = [
  'Trade Smarter, Not Harder',
  'Swap Anything, Anytime',
  'Your Gateway to DeFi',
  'Decentralized. Unstoppable. Yours.',
  'Where Liquidity Meets Innovation',
  'Trade Without Limits',
  'The Future of Trading is Here',
  'Powering the Next Wave of DeFi',
  'Seamless Swaps, Maximum Returns',
  'Built for Traders, by Traders',
  'Unlock the Power of Decentralized Trading',
  'Fast. Secure. Permissionless.',
  'Redefining On-Chain Trading',
  'Swap with Confidence',
  'Your DEX, Your Rules',
  'Trade Freely, Trade Fairly',
  'DeFi Made Simple',
  'The Liquidity Hub for Web3',
  'Next-Gen Decentralized Exchange',
  'Borderless Trading for Everyone',
  'Own Your Trades, Own Your Future',
  'Where Every Swap Counts',
  'Liquidity Without Boundaries',
  'Trade at the Speed of Light',
  'Empowering Decentralized Markets',
];

function getRandomSlogan(currentSlogan?: string): string {
  const available = DEX_SLOGANS.filter((s) => s !== currentSlogan);
  return available[Math.floor(Math.random() * available.length)];
}

// ----------------------------------------------------------------------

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
      {!supported && <ComingSoonBadge />}
      <CardActionArea onClick={supported ? onClick : undefined} disabled={!supported}>
        <CardContent>
          <Stack
            spacing={{ xs: 2, sm: 4 }}
            direction={{ xs: 'column', sm: 'row' }}
            sx={{ alignItems: { xs: 'center', sm: 'center' } }}
          >
            {selectedIcon}
            <Stack direction="column" spacing={2} sx={{ alignItems: { xs: 'center', sm: 'flex-start' } }}>
              <Typography
                variant="h4"
                sx={{
                  color: selected ? 'primary.main' : 'text.primary',
                  transition: 'color 0.3s ease',
                  fontSize: { xs: '1.25rem', sm: '1.5rem', md: '2.125rem' },
                  textAlign: { xs: 'center', sm: 'left' },
                }}
              >
                {title}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                  textAlign: { xs: 'center', sm: 'left' },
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
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const updates: Record<string, unknown> = {};
    if (!formData?.branding) {
      updates.branding = '1';
    }
    if (!formData?.dexDisplayName && formData?.projectName) {
      updates.dexDisplayName = formData.projectName;
    }
    if (!formData?.slogan) {
      updates.slogan = getRandomSlogan();
    }
    if (Object.keys(updates).length > 0) {
      onFormDataChange?.(updates);
    }
    onValidationChange?.(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCardClick = (value: string) => {
    onFormDataChange?.({ branding: value });
    onValidationChange?.(true);
  };

  const handleRandomSlogan = useCallback(() => {
    onFormDataChange?.({ slogan: getRandomSlogan(formData?.slogan as string) });
  }, [onFormDataChange, formData?.slogan]);

  const handleDropSingleFile = React.useCallback(
    (acceptedFiles: File[]) => {
      const newFile = acceptedFiles[0];
      if (newFile) {
        // Clear preset selection when uploading a custom logo
        onFormDataChange?.({ primaryLogo: newFile, selectedLogoId: null });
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
      <Grid container spacing={{ xs: 2, md: 4 }} sx={{ mt: { xs: 2, md: 4 } }}>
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
        <Upload
          value={formData?.primaryLogo || ''}
          onDrop={handleDropSingleFile}
          onDelete={() => onFormDataChange?.({ primaryLogo: null, selectedLogoId: null })}
          sx={{
            // Constrain preview area for logo icons
            '& > div:first-of-type': formData?.primaryLogo
              ? { padding: '80px 0', minHeight: 200, maxHeight: 260 }
              : {},
            '& img': {
              objectFit: 'contain !important' as any,
            },
          }}
        />
        <LogoPicker
          selectedLogoId={(formData?.selectedLogoId as string) || undefined}
          onSelect={(logoId, dataUri) =>
            onFormDataChange?.({ selectedLogoId: logoId, primaryLogo: dataUri })
          }
        />
      </Stack>

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 3, md: 6 }}
        sx={{
          mt: 4,
          alignItems: { xs: 'stretch', md: 'stretch' },
        }}
      >
        <Stack spacing={1} sx={{ width: '100%', display: 'flex' }}>
          <Typography
            variant="h5"
            sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
          >
            Slogan
          </Typography>
          <TextField
            fullWidth
            value={formData?.slogan || ''}
            placeholder="Enter slogan for your DEX"
            onChange={(e) => onFormDataChange?.({ slogan: e.target.value })}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Tooltip title="Random slogan">
                    <IconButton onClick={handleRandomSlogan} edge="end">
                      <Iconify icon="mdi:dice-multiple-outline" width={22} />
                    </IconButton>
                  </Tooltip>
                </InputAdornment>
              ),
            }}
          />
        </Stack>
      </Stack>
      <ThemeConfig formData={formData} onFormDataChange={onFormDataChange} />
      {/* <NetworkSelection formData={formData} onFormDataChange={onFormDataChange} /> */}
    </Box>
  );
}