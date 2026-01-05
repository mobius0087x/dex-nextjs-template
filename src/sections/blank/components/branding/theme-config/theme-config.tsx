'use client';

import React from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Grid from '@mui/material/Grid';
import Tabs from '@mui/material/Tabs';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { grey } from 'src/theme/core';

import { Fonts } from './fonts';
import { Radius } from './radius';
import { Spacing } from './spacing';
import { ColorPicker } from './color-picker';
import { LivePreview } from './live-preview';
import { TradingView } from './trading-view';

import type { StepComponentProps } from '../../../types';

// ----------------------------------------------------------------------

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: { xs: 2, md: 3 } }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

// ----------------------------------------------------------------------

export function ThemeConfig({ formData, onFormDataChange }: StepComponentProps) {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Stack spacing={1.5} sx={{ mt: 4 }}>
      <Typography
        variant="h5"
        sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
      >
        Theme Config
      </Typography>

      <Box
        sx={{
          width: '100%',
          p: { xs: 2, md: 3 },
          borderRadius: '10px',
          border: `1px solid ${grey['700']}`,
        }}
      >
        <Box sx={{ width: '100%' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', overflowX: 'auto' }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="theme config tabs"
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                '& .MuiTab-root': {
                  fontSize: { xs: '0.75rem', sm: '0.875rem' },
                  minWidth: { xs: 80, sm: 120 },
                  px: { xs: 1, sm: 2 },
                  textTransform: 'none',
                },
              }}
            >
              <Tab label="Color Picker" {...a11yProps(0)} />
              <Tab label="Fonts" {...a11yProps(1)} />
              <Tab label="Radius" {...a11yProps(2)} />
              <Tab label="Spacing" {...a11yProps(3)} />
              <Tab label="TradingView" {...a11yProps(4)} />
            </Tabs>
          </Box>

          <CustomTabPanel value={value} index={0}>
            <Grid container spacing={{ xs: 2, md: 3 }}>
              <Grid item xs={12} md={6}>
                <ColorPicker formData={formData} onFormDataChange={onFormDataChange} />
              </Grid>
              <Grid item xs={12} md={6}>
                <LivePreview />
              </Grid>
            </Grid>
          </CustomTabPanel>

          <CustomTabPanel value={value} index={1}>
            <Grid container spacing={{ xs: 2, md: 3 }}>
              <Grid item xs={12} md={6}>
                <Fonts />
              </Grid>
              <Grid item xs={12} md={6}>
                <LivePreview />
              </Grid>
            </Grid>
          </CustomTabPanel>

          <CustomTabPanel value={value} index={2}>
            <Grid container spacing={{ xs: 2, md: 3 }}>
              <Grid item xs={12} md={6}>
                <Radius />
              </Grid>
              <Grid item xs={12} md={6}>
                <LivePreview />
              </Grid>
            </Grid>
          </CustomTabPanel>

          <CustomTabPanel value={value} index={3}>
            <Grid container spacing={{ xs: 2, md: 3 }}>
              <Grid item xs={12} md={6}>
                <Spacing />
              </Grid>
              <Grid item xs={12} md={6}>
                <LivePreview />
              </Grid>
            </Grid>
          </CustomTabPanel>

          <CustomTabPanel value={value} index={4}>
            <Grid container spacing={{ xs: 2, md: 3 }}>
              <Grid item xs={12} md={6}>
                <TradingView />
              </Grid>
              <Grid item xs={12} md={6}>
                <LivePreview />
              </Grid>
            </Grid>
          </CustomTabPanel>
        </Box>
      </Box>
    </Stack>
  );
}

