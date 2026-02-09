'use client';

import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { grey } from 'src/theme/core';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type LivePreviewProps = {
  primary: string;
  primaryForeground: string;
  bullish: string;
  bearish: string;
};

// Fake order-book rows
const ASKS = [
  { price: '184.52', amount: '12.4', total: '2,288.05' },
  { price: '184.48', amount: '8.7', total: '1,604.98' },
  { price: '184.45', amount: '25.1', total: '4,629.70' },
  { price: '184.40', amount: '5.3', total: '977.32' },
];

const BIDS = [
  { price: '184.32', amount: '18.9', total: '3,483.65' },
  { price: '184.28', amount: '6.2', total: '1,142.54' },
  { price: '184.25', amount: '31.5', total: '5,803.88' },
  { price: '184.20', amount: '9.8', total: '1,805.16' },
];

// ----------------------------------------------------------------------

export function LivePreview({ primary, primaryForeground, bullish, bearish }: LivePreviewProps) {
  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack direction="row" spacing={1} alignItems="center">
          <Iconify icon="solar:eye-bold" width={20} />
          <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.125rem' } }}>
            Live Preview
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}>
          Changes apply in real-time
        </Typography>
      </Stack>

      <Box
        sx={{
          width: '100%',
          borderRadius: 2,
          bgcolor: '#0a0a0a',
          overflow: 'hidden',
          border: `1px solid ${grey['800']}`,
        }}
      >
      {/* Top bar with Connect Wallet */}
      <Box sx={{ px: 2, py: 1.25, borderBottom: `1px solid ${grey['800']}` }}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', color: primary }}>
            SOL / USDC
          </Typography>
          <Box sx={{ flex: 1 }} />
          <Box
            sx={{
              px: 1.5,
              py: 0.5,
              borderRadius: 1,
              bgcolor: primary,
              color: primaryForeground,
              fontSize: '0.7rem',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              cursor: 'default',
            }}
          >
            Connect Wallet
          </Box>
        </Stack>
      </Box>

      {/* Price bar */}
      <Box sx={{ px: 2, py: 1.25, borderBottom: `1px solid ${grey['800']}` }}>
        <Stack direction="row" alignItems="baseline" spacing={1}>
          <Typography sx={{ fontWeight: 700, fontSize: '1.25rem', color: bullish }}>
            184.35
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', color: bullish }}>
            +2.41%
          </Typography>
          <Box sx={{ flex: 1 }} />
          <Typography sx={{ fontSize: '0.7rem', color: grey['500'] }}>
            24h Vol: 1.2M
          </Typography>
        </Stack>
      </Box>

      {/* Order book */}
      <Box sx={{ px: 2, py: 1.5 }}>
        {/* Column headers */}
        <Stack
          direction="row"
          sx={{ mb: 0.75 }}
        >
          <Typography sx={{ flex: 1, fontSize: '0.65rem', color: grey['500'], fontWeight: 600, textTransform: 'uppercase' }}>
            Price
          </Typography>
          <Typography sx={{ flex: 1, fontSize: '0.65rem', color: grey['500'], fontWeight: 600, textTransform: 'uppercase', textAlign: 'right' }}>
            Amount
          </Typography>
          <Typography sx={{ flex: 1, fontSize: '0.65rem', color: grey['500'], fontWeight: 600, textTransform: 'uppercase', textAlign: 'right' }}>
            Total
          </Typography>
        </Stack>

        {/* Asks (sell) */}
        {ASKS.map((row, i) => (
          <Stack
            key={`ask-${i}`}
            direction="row"
            sx={{
              py: 0.3,
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                right: 0,
                top: 0,
                bottom: 0,
                width: `${20 + i * 18}%`,
                bgcolor: bearish,
                opacity: 0.08,
                borderRadius: 0.5,
              },
            }}
          >
            <Typography sx={{ flex: 1, fontSize: '0.75rem', color: bearish, fontFamily: 'monospace' }}>
              {row.price}
            </Typography>
            <Typography sx={{ flex: 1, fontSize: '0.75rem', color: grey['400'], textAlign: 'right', fontFamily: 'monospace' }}>
              {row.amount}
            </Typography>
            <Typography sx={{ flex: 1, fontSize: '0.75rem', color: grey['500'], textAlign: 'right', fontFamily: 'monospace' }}>
              {row.total}
            </Typography>
          </Stack>
        ))}

        {/* Spread */}
        <Box sx={{ py: 0.75, my: 0.5, borderTop: `1px dashed ${grey['800']}`, borderBottom: `1px dashed ${grey['800']}` }}>
          <Stack direction="row" justifyContent="center" alignItems="center" spacing={0.5}>
            <Typography sx={{ fontSize: '0.7rem', color: grey['500'] }}>Spread</Typography>
            <Typography sx={{ fontSize: '0.75rem', color: primary, fontWeight: 700, fontFamily: 'monospace' }}>
              0.08
            </Typography>
            <Typography sx={{ fontSize: '0.7rem', color: grey['600'] }}>(0.04%)</Typography>
          </Stack>
        </Box>

        {/* Bids (buy) */}
        {BIDS.map((row, i) => (
          <Stack
            key={`bid-${i}`}
            direction="row"
            sx={{
              py: 0.3,
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                right: 0,
                top: 0,
                bottom: 0,
                width: `${20 + i * 18}%`,
                bgcolor: bullish,
                opacity: 0.08,
                borderRadius: 0.5,
              },
            }}
          >
            <Typography sx={{ flex: 1, fontSize: '0.75rem', color: bullish, fontFamily: 'monospace' }}>
              {row.price}
            </Typography>
            <Typography sx={{ flex: 1, fontSize: '0.75rem', color: grey['400'], textAlign: 'right', fontFamily: 'monospace' }}>
              {row.amount}
            </Typography>
            <Typography sx={{ flex: 1, fontSize: '0.75rem', color: grey['500'], textAlign: 'right', fontFamily: 'monospace' }}>
              {row.total}
            </Typography>
          </Stack>
        ))}
      </Box>

      {/* Buy / Sell buttons */}
      <Box sx={{ px: 2, pb: 2, pt: 1 }}>
        <Stack direction="row" spacing={1.5}>
          <Box
            sx={{
              flex: 1,
              py: 1,
              borderRadius: 1,
              bgcolor: bullish,
              color: '#fff',
              textAlign: 'center',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'default',
              transition: 'all 0.3s',
              boxShadow: `0 2px 8px ${bullish}40`,
            }}
          >
            Buy
          </Box>
          <Box
            sx={{
              flex: 1,
              py: 1,
              borderRadius: 1,
              bgcolor: bearish,
              color: '#fff',
              textAlign: 'center',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'default',
              transition: 'all 0.3s',
              boxShadow: `0 2px 8px ${bearish}40`,
            }}
          >
            Sell
          </Box>
        </Stack>
      </Box>

      {/* Footer tab bar */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          borderTop: `1px solid ${grey['800']}`,
          display: 'flex',
          justifyContent: 'space-around',
        }}
      >
        {[
          { label: 'Trade', icon: 'mdi:swap-vertical', active: true },
          { label: 'Pool', icon: 'mdi:water-outline', active: false },
          { label: 'Chart', icon: 'mdi:chart-line', active: false },
          { label: 'Portfolio', icon: 'mdi:wallet-outline', active: false },
        ].map((tab) => (
          <Stack key={tab.label} alignItems="center" spacing={0.5}>
            <Iconify
              icon={tab.icon}
              width={20}
              sx={{ color: tab.active ? primary : grey['600'] }}
            />
            <Typography
              sx={{
                fontSize: '0.7rem',
                color: tab.active ? primary : grey['600'],
                fontWeight: tab.active ? 700 : 400,
              }}
            >
              {tab.label}
            </Typography>
          </Stack>
        ))}
      </Box>
      </Box>
    </Stack>
  );
}
