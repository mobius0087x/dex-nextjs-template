'use client';

import React from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Grid from '@mui/material/Grid';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';

import { grey } from 'src/theme/core';

import { Iconify } from 'src/components/iconify';

import type { StepComponentProps } from '../../types';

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
      {value === index && <Box sx={{ p: { xs: 1, md: 3 } }}>{children}</Box>}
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

type NetworkCardProps = {
  name: string;
  subtitle: string;
  icon: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
};

function NetworkCard({ name, subtitle, icon, selected = false, onClick }: NetworkCardProps) {
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      onClick={onClick}
      sx={{
        position: 'relative',
        bgcolor: grey['900'],
        borderRadius: 2,
        boxShadow: 'none',
      }}
    >
      <CardActionArea>
        <CardContent>
          <Stack 
            direction="row" 
            spacing={{ xs: 1.5, sm: 2 }} 
            sx={{ alignItems: 'center' }}
          >
            <Box
              sx={{
                width: { xs: 40, sm: 48 },
                height: { xs: 40, sm: 48 },
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'background.paper',
                flexShrink: 0,
              }}
            >
              {icon}
            </Box>
            <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
              <Typography 
                variant="subtitle1" 
                sx={{ 
                  fontWeight: 600,
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                }}
              >
                {name}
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
            <Box
              sx={{
                width: { xs: 20, sm: 24 },
                height: { xs: 20, sm: 24 },
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: selected
                  ? `2px solid ${theme.palette.primary.main}`
                  : `2px solid ${grey['600']}`,
                bgcolor: selected ? theme.palette.primary.main : 'transparent',
                flexShrink: 0,
              }}
            >
              {selected && (
                <Iconify
                  icon="material-symbols:check"
                  sx={{ width: { xs: 12, sm: 16 }, height: { xs: 12, sm: 16 }, color: 'common.black' }}
                />
              )}
            </Box>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

// ----------------------------------------------------------------------

type Network = {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ReactNode;
  isTestnet: boolean;
};

const networks: Network[] = [
  {
    id: 'ethereum',
    name: 'Ethereum',
    subtitle: 'Ethereum Mainnet',
    icon: <Iconify icon="hugeicons:ethereum" width={32} height={32} color="common.white" />,
    isTestnet: false,
  },
  {
    id: 'bnb',
    name: 'BNB Chain',
    subtitle: 'BNB Smart Chain',
    icon: <Iconify icon="token-branded:binance" width={32} height={32} color="common.white" />,
    isTestnet: false,
  },
  {
    id: 'sol',
    name: 'Solana',
    subtitle: 'Solana Mainnet',
    icon: <Iconify icon="token-branded:solana" width={32} height={32} color="common.white" />,
    isTestnet: false,
  },
  {
    id: 'sepolia',
    name: 'Sepolia',
    subtitle: 'Ethereum Testnet',
    icon: <Iconify icon="logos:ethereum-color" width={32} height={32} color="common.white" />,
    isTestnet: true,
  },
];

// ----------------------------------------------------------------------

export function NetworkSelection({ formData, onFormDataChange }: StepComponentProps) {
  const [value, setValue] = React.useState(0);
  const [selectedNetworks, setSelectedNetworks] = React.useState<string[]>(
    formData?.networks || ['ethereum']
  );

  React.useEffect(() => {
    if (formData?.networks) {
      setSelectedNetworks(formData.networks);
    } else if (!formData?.networks) {
      const defaultNetworks = ['ethereum'];
      setSelectedNetworks(defaultNetworks);
      onFormDataChange?.({ networks: defaultNetworks });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData?.networks]);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const handleNetworkSelect = (networkId: string) => {
    setSelectedNetworks((prev) => {
      const newSelection = prev.includes(networkId)
        ? prev.filter((id) => id !== networkId)
        : [...prev, networkId];
      onFormDataChange?.({ networks: newSelection });
      return newSelection;
    });
  };

  return (
    <Stack spacing={1.5} sx={{ mt: 4 }}>
      <Typography 
        variant="h5"
        sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
      >
        Network
      </Typography>

      <Box 
        sx={{ 
          width: '100%', 
          p: { xs: 2, md: 5 }, 
          borderRadius: '10px', 
          border: `1px solid ${grey['700']}` 
        }}
      >
        <Box sx={{ width: '100%' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', overflowX: 'auto' }}>
            <Tabs 
              value={value} 
              onChange={handleChange} 
              aria-label="basic tabs example"
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                '& .MuiTab-root': {
                  fontSize: { xs: '0.75rem', sm: '0.875rem' },
                  minWidth: { xs: 80, sm: 120 },
                  px: { xs: 1, sm: 2 },
                },
              }}
            >
              <Tab label="All Networks" {...a11yProps(0)} />
              <Tab label="Mainnet" {...a11yProps(1)} />
              <Tab label="Testnet" {...a11yProps(2)} />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <Grid container spacing={{ xs: 1.5, sm: 2 }}>
              {networks.map((network) => (
                <Grid key={network.id} item xs={12} sm={6} md={4}>
                  <NetworkCard
                    name={network.name}
                    subtitle={network.subtitle}
                    icon={network.icon}
                    selected={selectedNetworks.includes(network.id)}
                    onClick={() => handleNetworkSelect(network.id)}
                  />
                </Grid>
              ))}
            </Grid>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <Grid container spacing={{ xs: 1.5, sm: 2 }}>
              {networks.filter((network) => !network.isTestnet).map((network) => (
                <Grid key={network.id} item xs={12} sm={6} md={4}>
                  <NetworkCard
                    name={network.name}
                    subtitle={network.subtitle}
                    icon={network.icon}
                    selected={selectedNetworks.includes(network.id)}
                    onClick={() => handleNetworkSelect(network.id)}
                  />
                </Grid>
              ))}
            </Grid>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <Grid container spacing={{ xs: 1.5, sm: 2 }}>
              {networks.filter((network) => network.isTestnet).map((network) => (
                <Grid key={network.id} item xs={12} sm={6} md={4}>
                  <NetworkCard
                    name={network.name}
                    subtitle={network.subtitle}
                    icon={network.icon}
                    selected={selectedNetworks.includes(network.id)}
                    onClick={() => handleNetworkSelect(network.id)}
                  />
                </Grid>
              ))}
            </Grid>
          </CustomTabPanel>
        </Box>
      </Box>
    </Stack>
  );
}

