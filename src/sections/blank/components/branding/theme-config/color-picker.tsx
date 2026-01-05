'use client';

import React from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import { Input } from '@mui/material';
import Tabs from '@mui/material/Tabs';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { grey, primary } from 'src/theme/core';

import type { ColorItemData, StepComponentProps } from '../../../types';

// ----------------------------------------------------------------------

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function ColorTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`color-tabpanel-${index}`}
      aria-labelledby={`color-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `color-tab-${index}`,
    'aria-controls': `color-tabpanel-${index}`,
  };
}

const tabStyle = {
  textTransform: 'none',
  minWidth: 0,
  minHeight: '32px',
  padding: '6px 16px',
  borderRadius: '8px',
  bgcolor: 'transparent',
  fontSize: { xs: '0.75rem', sm: '0.875rem' },
  fontWeight: 500,
  transition: 'all 0.2s',
  '&.Mui-selected': {
    color: 'common.black',
    bgcolor: primary.main,
  },
  '&:hover': {
    bgcolor: primary.lighter,
    color: 'common.black',
  },
};

// ----------------------------------------------------------------------

interface ColorItemProps {
  label: string;
  subtitle: string;
  value: string;
  onChange: (color: string) => void;
}

export function ColorItem({ label, subtitle, value, onChange }: ColorItemProps) {
  const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <Box
      sx={{
        position: 'relative',
        bgcolor: grey['900'],
        borderRadius: 2,
      }}
    >
      <Box sx={{ p: { xs: 1.5, sm: 2 } }}>
        <Stack
          direction="row"
          spacing={{ xs: 1.5, sm: 2 }}
          sx={{ alignItems: 'center' }}
        >
          <Box
            sx={{
              position: 'relative',
              width: { xs: 40, sm: 48 },
              height: { xs: 40, sm: 48 },
              flexShrink: 0,
            }}
          >
            <Box
              sx={{
                width: '100%',
                height: '100%',
                borderRadius: 1,
                bgcolor: value,
                border: `1px solid ${grey['700']}`,
              }}
            />
            <Input
              type="color"
              value={value}
              onChange={handleColorChange}
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0,
                cursor: 'pointer',
                zIndex: 1,
                '& input': {
                  cursor: 'pointer',
                  width: '100%',
                  height: '100%',
                },
              }}
            />
          </Box>
          <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                fontSize: { xs: '0.875rem', sm: '1rem' },
              }}
            >
              {label}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {subtitle}
            </Typography>
          </Stack>
          <Typography variant="subtitle1" sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}>
            {value.toUpperCase()}
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
}



// ----------------------------------------------------------------------

const defaultPrimaryColors: ColorItemData[] = [
    {
      id: 'primary',
      label: 'Primary',
      subtitle: 'Main brand color',
      value: '#94B62F',
    },
    {
      id: 'primaryHover',
      label: 'Primary hover',
      subtitle: 'Hover state',
      value: '#C7FA2F',
    },
    {
      id: 'primaryActive',
      label: 'Primary active',
      subtitle: 'Active/pressed state',
      value: '#FAFFEC',
    },
    {
      id: 'primaryDisabled',
      label: 'Primary disabled',
      subtitle: 'Disabled state',
      value: '#555555',
    },
];

const defaultStatusColors: ColorItemData[] = [
    {
      id: 'success',
      label: 'Success',
      subtitle: 'Success state',
      value: '#4CAF50',
    },
    {
      id: 'error',
      label: 'Error',
      subtitle: 'Error state',
      value: '#F44336',
    },
    {
      id: 'warning',
      label: 'Warning',
      subtitle: 'Warning state',
      value: '#FF9800',
    },
    {
      id: 'info',
      label: 'Info',
      subtitle: 'Info state',
      value: '#2196F3',
    },
];

const defaultBaseColors: ColorItemData[] = [
    {
      id: 'background',
      label: 'Background',
      subtitle: 'Main background color',
      value: '#000000',
    },
    {
      id: 'surface',
      label: 'Surface',
      subtitle: 'Surface color',
      value: '#1A1A1A',
    },
    {
      id: 'text',
      label: 'Text',
      subtitle: 'Primary text color',
      value: '#FFFFFF',
    },
    {
      id: 'textSecondary',
      label: 'Text Secondary',
      subtitle: 'Secondary text color',
      value: '#B0B0B0',
    },
];

const defaultTradingColors: ColorItemData[] = [
    {
      id: 'buy',
      label: 'Buy',
      subtitle: 'Buy order color',
      value: '#00C853',
    },
    {
      id: 'sell',
      label: 'Sell',
      subtitle: 'Sell order color',
      value: '#FF1744',
    },
    {
      id: 'neutral',
      label: 'Neutral',
      subtitle: 'Neutral trading color',
      value: '#757575',
    },
];

const defaultFillColors: ColorItemData[] = [
    {
      id: 'fillPrimary',
      label: 'Fill Primary',
      subtitle: 'Primary fill color',
      value: '#94B62F',
    },
    {
      id: 'fillSecondary',
      label: 'Fill Secondary',
      subtitle: 'Secondary fill color',
      value: '#C7FA2F',
    },
    {
      id: 'fillTertiary',
      label: 'Fill Tertiary',
      subtitle: 'Tertiary fill color',
      value: '#FAFFEC',
    },
];

export function ColorPicker({ formData, onFormDataChange }: StepComponentProps) {
  const [value, setValue] = React.useState(0);

  const primaryColors = formData?.themeConfig?.primaryColors || defaultPrimaryColors;
  const statusColors = formData?.themeConfig?.statusColors || defaultStatusColors;
  const baseColors = formData?.themeConfig?.baseColors || defaultBaseColors;
  const tradingColors = formData?.themeConfig?.tradingColors || defaultTradingColors;
  const fillColors = formData?.themeConfig?.fillColors || defaultFillColors;

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const createColorChangeHandler = (colorType: 'primaryColors' | 'statusColors' | 'baseColors' | 'tradingColors' | 'fillColors') => {
    const defaultColorsMap = {
      primaryColors: defaultPrimaryColors,
      statusColors: defaultStatusColors,
      baseColors: defaultBaseColors,
      tradingColors: defaultTradingColors,
      fillColors: defaultFillColors,
    };

    return (id: string, color: string) => {
      const currentColors = formData?.themeConfig?.[colorType] || defaultColorsMap[colorType];
      const updatedColors = currentColors.map((item) => (item.id === id ? { ...item, value: color } : item));
      
      onFormDataChange?.({
        themeConfig: {
          ...formData?.themeConfig,
          [colorType]: updatedColors,
        },
      });
    };
  };

  const handlePrimaryColorChange = createColorChangeHandler('primaryColors');
  const handleStatusColorChange = createColorChangeHandler('statusColors');
  const handleBaseColorChange = createColorChangeHandler('baseColors');
  const handleTradingColorChange = createColorChangeHandler('tradingColors');
  const handleFillColorChange = createColorChangeHandler('fillColors');

  return (
    <Box>
      <Box sx={{ my: 2 }}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons={false}
          TabIndicatorProps={{
            style: { display: 'none' },
          }}
          aria-label="color picker tabs"
          sx={{
            minHeight: 'auto',
            '& .MuiTabs-flexContainer': {
              gap: '8px',
            },
          }}
        >
          <Tab label="Primary" {...a11yProps(0)} sx={tabStyle} />
          <Tab label="Status" {...a11yProps(1)} sx={tabStyle} />
          <Tab label="Base" {...a11yProps(2)} sx={tabStyle} />
          <Tab label="Trading" {...a11yProps(3)} sx={tabStyle} />
          <Tab label="Fill" {...a11yProps(4)} sx={tabStyle} />
        </Tabs>
      </Box>

      <ColorTabPanel value={value} index={0}>
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            Primary Brand Colors
          </Typography>
          {primaryColors.map((item) => (
            <ColorItem
              key={item.id}
              label={item.label}
              subtitle={item.subtitle}
              value={item.value}
              onChange={(color) => handlePrimaryColorChange(item.id, color)}
            />
          ))}
        </Stack>
      </ColorTabPanel>

      <ColorTabPanel value={value} index={1}>
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            Status color settings
          </Typography>
          {statusColors.map((item) => (
            <ColorItem
              key={item.id}
              label={item.label}
              subtitle={item.subtitle}
              value={item.value}
              onChange={(color) => handleStatusColorChange(item.id, color)}
            />
          ))}
        </Stack>
      </ColorTabPanel>

      <ColorTabPanel value={value} index={2}>
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            Base color settings
          </Typography>
          {baseColors.map((item) => (
            <ColorItem
              key={item.id}
              label={item.label}
              subtitle={item.subtitle}
              value={item.value}
              onChange={(color) => handleBaseColorChange(item.id, color)}
            />
          ))}
        </Stack>
      </ColorTabPanel>

      <ColorTabPanel value={value} index={3}>
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            Trading color settings
          </Typography>
          {tradingColors.map((item) => (
            <ColorItem
              key={item.id}
              label={item.label}
              subtitle={item.subtitle}
              value={item.value}
              onChange={(color) => handleTradingColorChange(item.id, color)}
            />
          ))}
        </Stack>
      </ColorTabPanel>

      <ColorTabPanel value={value} index={4}>
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            Fill color settings
          </Typography>
          {fillColors.map((item) => (
            <ColorItem
              key={item.id}
              label={item.label}
              subtitle={item.subtitle}
              value={item.value}
              onChange={(color) => handleFillColorChange(item.id, color)}
            />
          ))}
        </Stack>
      </ColorTabPanel>
    </Box >
  );
}

