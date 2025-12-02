'use client';

import { useMemo, useState } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import { useTheme, alpha as hexAlpha } from "@mui/material/styles";

import { DashboardContent } from "src/layouts/dashboard";

import { Iconify } from "src/components/iconify";
import { ChartPie } from "src/components/chart-view/chart-pie";
import { ChartArea } from "src/components/chart-view/chart-area";

import { AppWidgetSummary } from "./components/app-widget-summary";




// ----------------------------------------------------------------------

type VolumeDistributionDetailsProps = {
  categories: string[];
  series: number[];
};

function VolumeDistributionDetails({ categories, series }: VolumeDistributionDetailsProps) {
  const theme = useTheme();

  const colors = useMemo(() => [
    hexAlpha(theme.palette.primary.dark, 0.8),
    theme.palette.warning.main,
    theme.palette.info.dark,
    theme.palette.error.main,
    theme.palette.success.main,
  ], [theme]);

  return (
    <Stack spacing={2}>
      {categories.map((category, index) => (
        <Box
          key={category}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            py: 1,
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', flex: 1 }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: colors[index] || 'primary.main',
                flexShrink: 0,
              }}
            />
            <Typography variant="body1">{category}</Typography>
          </Stack>
          <Typography variant="body1" sx={{ fontWeight: 600 }}>
            {series[index]?.toFixed(2)}%
          </Typography>
        </Box>
      ))}
    </Stack>
  );
}

// ----------------------------------------------------------------------

export function DataView() {
  const [selectedTab, setSelectedTab] = useState('24H');

  const pieChartData = useMemo(() => ({
    categories: ['ETH', 'USDT', 'USDC', 'DAI', 'Others'],
    series: [8.1, 29.8, 20.0, 17.7, 23.4],
  }), []);

  return (
    <DashboardContent maxWidth="xl">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Stack spacing={0.5}>
          <Typography variant="h4">Welcome: 0x742d...0bEb</Typography>
          <Typography variant="body1" color="text.secondary">Terminal of my-liberfi-dex </Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button variant='outlined' color="primary" startIcon={<Iconify icon="mdi:refresh" />}>Refresh</Button>
          <Button variant='contained' color="primary" startIcon={<Iconify icon="mdi:cog" />}>Settings</Button>
        </Stack>
      </Box>
      <Stack spacing={4} sx={{ mt: 2 }}>
        <Stack direction="row" spacing={1}>
          <Button variant={selectedTab === '24H' ? 'contained' : 'outlined'} color="primary" onClick={() => setSelectedTab('24H')}>24H</Button>
          <Button variant={selectedTab === '7D' ? 'contained' : 'outlined'} color="primary" onClick={() => setSelectedTab('7D')}>7D</Button>
          <Button variant={selectedTab === '30D' ? 'contained' : 'outlined'} color="primary" onClick={() => setSelectedTab('30D')}>30D</Button>
          <Button variant={selectedTab === '90D' ? 'contained' : 'outlined'} color="primary" onClick={() => setSelectedTab('90D')}>90D</Button>
        </Stack>
        <Grid container spacing={3}>
          <Grid xs={12} md={3} item>
            <AppWidgetSummary
              title="Total Trading Volume"
              percent={23.6}
              total={1876543}
            />
          </Grid>
          <Grid xs={12} md={3} item>
            <AppWidgetSummary
              title="Total Fees Collected"
              percent={18.2}
              total={5629}
            />
          </Grid>
          <Grid xs={12} md={3} item>
            <AppWidgetSummary
              title="Active Users"
              percent={12.8}
              total={2689}
            />
          </Grid>
          <Grid xs={12} md={3} item>
            <AppWidgetSummary
              title="New Users"
              percent={12.8}
              total={2689}
            />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid xs={12} md={8} item>
            <Card sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Stack spacing={2} sx={{ flex: 1, display: 'flex' }}>
                <Box>
                  <Typography variant="h6">Trading Volume</Typography>
                  <Typography variant="body1" color="text.secondary">Daily trading volume and transaction count</Typography>
                </Box>
                <Box sx={{ flex: 1, display: 'flex', minHeight: 0 }}>
                  <ChartArea
                    chart={{
                      categories: [
                        'Jan',
                        'Feb',
                        'Mar',
                        'Apr',
                        'May',
                        'Jun',
                        'Jul',
                        'Aug',
                        'Sep',
                        'Oct',
                        'Nov',
                        'Dec',
                      ],
                      series: [
                        { name: 'Total Trading Volume', data: [32, 40, 28, 42, 64, 72, 56, 80, 100] },
                      ],
                    }}
                  />
                </Box>
              </Stack>
            </Card>
          </Grid>
          <Grid xs={12} md={4} item>
            <Card sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Stack spacing={2} sx={{ flex: 1 }}>
                <Box>
                  <Typography variant="h6">Volume Distribution</Typography>
                  <Typography variant="body1" color="text.secondary">Trading pairs by volume</Typography>
                </Box>

                <ChartPie chart={pieChartData} />
                <Divider sx={{ my: 3 }} />
                <VolumeDistributionDetails
                  categories={pieChartData.categories}
                  series={pieChartData.series}
                />
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </Stack>

    </DashboardContent >
  );
}