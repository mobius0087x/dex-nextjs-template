'use client';

import React from 'react';
import { Box, Button, Divider, Grid, IconButton, Stack } from "@mui/material";
import Typography from "@mui/material/Typography";
import { Iconify } from "src/components/iconify";
import { useCopyToClipboard } from "src/hooks/use-copy-to-clipboard";
import { DashboardContent } from "src/layouts/dashboard";
import { textGradient } from "src/theme/styles";

export function SuccessView() {
  const { copy } = useCopyToClipboard();

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={{ xs: 3, md: 2 }} alignItems="center" mt={{ xs: 4, md: 5 }}>
        <Box>
          <Iconify icon="mdi:check-circle" width={100} height={100} color="primary.main" />
        </Box>
        <Stack spacing={{ xs: 1.5, md: 1 }} alignItems="center" px={{ xs: 2, md: 0 }}>
          <Box
            sx={{
              width: 1,
              textAlign: 'center',
              ...textGradient(`to right, #FFFFFF 0%, #CAFC60 100%`),
              fontSize: { xs: 28, md: 40 },
              fontWeight: 700,
            }}
          >
            Deployment Succeed!
          </Box>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ textAlign: 'center', maxWidth: 520 }}
          >
            Your DEX is now live and accessible worldwide
          </Typography>
        </Stack>
      </Stack>
      <Box sx={{ display: 'flex', justifyContent: 'center', px: { xs: 2, md: 0 } }}>
        <Box
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            width: '100%',
            mt: { xs: 6, md: 10 },
            maxWidth: 'lg',
          }}
        >
          <Stack spacing={1} pt={{ xs: 4, md: 7 }} px={{ xs: 3, md: 8 }} pb={{ xs: 5, md: 10 }}>
            <Stack spacing={{ xs: 2, md: 3 }}>
              <Stack>
                <Typography
                  sx={{
                    ...textGradient(`to right, #FFFFFF 0%, #CAFC60 100%`),
                    fontSize: { xs: 22, md: 28 },
                    fontWeight: 700,
                  }}
                >
                  Live DEX URL
                </Typography>
                <Stack direction="row" sx={{ alignItems: 'center' }}>
                  <Typography variant="body1" color="text.secondary">https://my-liberfi-dex-demo.vercel.app</Typography>
                  <IconButton onClick={() => copy('https://my-liberfi-dex-demo.vercel.app')}>
                    <Iconify icon="mdi:content-copy" />
                  </IconButton>
                </Stack>
              </Stack>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ alignItems: { xs: 'stretch', sm: 'center' }, width: '100%' }}
              >
                <Button
                  variant="contained"
                  size="large"
                  color="primary"
                  sx={{ width: '100%', height: 56 }}
                >
                  <Iconify icon="mdi:open-in-new" sx={{ mr: 1 }} /> Visit Your DEX
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  color="primary"
                  sx={{ width: '100%', height: 56 }}
                >
                  <Iconify icon="mdi:view-dashboard" sx={{ mr: 1 }} />
                  View Dashboard
                </Button>
              </Stack>
            </Stack>
          </Stack>

          <Divider />
          <Box pt={{ xs: 4, md: 10 }} px={{ xs: 3, md: 7 }} pb={{ xs: 5, md: 8 }}>
            <Grid
              container
              columnSpacing={{ xs: 0, md: 3 }}
              rowSpacing={{ xs: 2.5, md: 3 }}
              alignItems="stretch"
            >
              <Grid item xs={12} md={6} lg={4}>
                <Stack
                  spacing={2}
                  sx={{
                    p: { xs: 2.5, md: 3 },
                    backgroundColor: 'grey.800',
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Stack spacing={1} direction="row" alignItems="center">
                      <Iconify icon="mdi:account-circle" width={24} height={24} color="primary.main" />
                      <Typography variant="body1" color="text.secondary">Owner Address</Typography>
                    </Stack>
                    <IconButton onClick={() => copy('0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb')}>
                      <Iconify icon="mdi:content-copy" />
                    </IconButton>
                  </Box>
                  <Typography variant="h6" sx={{ width: '100%', wordBreak: 'break-all', whiteSpace: 'normal' }}>
                    0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
                  </Typography>
                </Stack>
              </Grid>
              <Grid item xs={12} md={6} lg={4}>
                <Stack
                  spacing={2}
                  sx={{
                    p: { xs: 2.5, md: 3 },
                    backgroundColor: 'grey.800',
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <Stack spacing={1} direction="row" alignItems="center">
                    <Iconify icon="mdi:tag" width={24} height={24} color="primary.main" />
                    <Typography variant="body1" color="text.secondary">Project ID</Typography>
                  </Stack>
                  <Typography variant="h6" sx={{ width: '100%', wordBreak: 'break-all', whiteSpace: 'normal' }}>
                    dex_p9k2m5x7n4q1
                  </Typography>
                </Stack>
              </Grid>
              <Grid item xs={12} md={6} lg={4}>
                <Stack
                  spacing={2}
                  sx={{
                    p: { xs: 2.5, md: 3 },
                    backgroundColor: 'grey.800',
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <Stack spacing={1} direction="row" alignItems="center">
                    <Iconify icon="mdi:calendar" width={24} height={24} color="primary.main" />
                    <Typography variant="body1" color="text.secondary">Deployed At</Typography>
                  </Stack>
                  <Typography variant="h6" sx={{ width: '100%', wordBreak: 'break-all', whiteSpace: 'normal' }}>
                    November 8, 2025 at 05:00 PM
                  </Typography>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Box>
    </DashboardContent>
  );
}