'use client';

import React, { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

/**
 * 12 preset DEX logo SVGs (64×64 viewBox, white strokes/fills on transparent).
 * Each is stored as a data‑URI so it can be written straight into formData.primaryLogo.
 */
const PRESET_LOGOS: { id: string; label: string; svg: string }[] = [
  {
    id: 'hexagon-swap',
    label: 'Hexagon Swap',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><polygon points="32,4 58,18 58,46 32,60 6,46 6,18" stroke="white" stroke-width="2.5" fill="none"/><path d="M22 28 L32 20 L42 28" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 36 L32 44 L42 36" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'lightning-bolt',
    label: 'Lightning Trade',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="28" stroke="white" stroke-width="2.5" fill="none"/><polygon points="28,12 20,36 30,36 24,52 44,28 34,28 40,12" fill="white"/></svg>`,
  },
  {
    id: 'diamond-fi',
    label: 'Diamond Fi',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><polygon points="32,6 54,24 32,58 10,24" stroke="white" stroke-width="2.5" fill="none" stroke-linejoin="round"/><line x1="10" y1="24" x2="54" y2="24" stroke="white" stroke-width="2"/><line x1="22" y1="24" x2="32" y2="6" stroke="white" stroke-width="1.5"/><line x1="42" y1="24" x2="32" y2="6" stroke="white" stroke-width="1.5"/><line x1="22" y1="24" x2="32" y2="58" stroke="white" stroke-width="1.5"/><line x1="42" y1="24" x2="32" y2="58" stroke="white" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'orbit-dex',
    label: 'Orbit DEX',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="6" fill="white"/><ellipse cx="32" cy="32" rx="28" ry="12" stroke="white" stroke-width="2" fill="none"/><ellipse cx="32" cy="32" rx="28" ry="12" stroke="white" stroke-width="2" fill="none" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="28" ry="12" stroke="white" stroke-width="2" fill="none" transform="rotate(120 32 32)"/></svg>`,
  },
  {
    id: 'swap-arrows',
    label: 'Swap Arrows',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><rect x="6" y="6" width="52" height="52" rx="12" stroke="white" stroke-width="2.5" fill="none"/><path d="M18 24 H42 L36 18" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M46 40 H22 L28 46" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`,
  },
  {
    id: 'shield-fi',
    label: 'Shield Fi',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><path d="M32 6 L54 16 V36 C54 48 32 58 32 58 C32 58 10 48 10 36 V16 Z" stroke="white" stroke-width="2.5" fill="none" stroke-linejoin="round"/><path d="M24 32 L30 38 L42 26" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'wave-liquid',
    label: 'Wave Liquidity',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="28" stroke="white" stroke-width="2.5" fill="none"/><path d="M10 32 Q18 20 26 32 Q34 44 42 32 Q50 20 54 32" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M10 24 Q18 12 26 24 Q34 36 42 24 Q50 12 54 24" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.5"/><path d="M10 40 Q18 28 26 40 Q34 52 42 40 Q50 28 54 40" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.5"/></svg>`,
  },
  {
    id: 'star-burst',
    label: 'Star DEX',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><polygon points="32,4 38,24 58,24 42,36 48,56 32,44 16,56 22,36 6,24 26,24" stroke="white" stroke-width="2.5" fill="none" stroke-linejoin="round"/><circle cx="32" cy="32" r="8" stroke="white" stroke-width="2" fill="none"/></svg>`,
  },
  {
    id: 'cube-chain',
    label: 'Cube Chain',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><path d="M32 8 L56 20 V44 L32 56 L8 44 V20 Z" stroke="white" stroke-width="2.5" fill="none" stroke-linejoin="round"/><path d="M32 8 V32 L56 20" stroke="white" stroke-width="1.5" fill="none"/><path d="M32 32 L8 20" stroke="white" stroke-width="1.5" fill="none"/><path d="M32 32 V56" stroke="white" stroke-width="1.5" fill="none"/></svg>`,
  },
  {
    id: 'flame-dex',
    label: 'Flame DEX',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><path d="M32 6 C32 6 48 18 48 36 C48 48 40 56 32 56 C24 56 16 48 16 36 C16 18 32 6 32 6 Z" stroke="white" stroke-width="2.5" fill="none" stroke-linejoin="round"/><path d="M32 28 C32 28 40 34 40 42 C40 48 36 52 32 52 C28 52 24 48 24 42 C24 34 32 28 32 28 Z" fill="white" opacity="0.9"/></svg>`,
  },
  {
    id: 'prism-trade',
    label: 'Prism Trade',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><polygon points="32,6 56,52 8,52" stroke="white" stroke-width="2.5" fill="none" stroke-linejoin="round"/><polygon points="32,22 44,46 20,46" stroke="white" stroke-width="1.5" fill="none" stroke-linejoin="round"/><line x1="32" y1="6" x2="32" y2="22" stroke="white" stroke-width="1.5"/><line x1="56" y1="52" x2="44" y2="46" stroke="white" stroke-width="1.5"/><line x1="8" y1="52" x2="20" y2="46" stroke="white" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'infinity-swap',
    label: 'Infinity Swap',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><path d="M32 32 C32 32 40 18 50 18 C56 18 60 24 60 32 C60 40 56 46 50 46 C40 46 32 32 32 32 Z" stroke="white" stroke-width="2.5" fill="none"/><path d="M32 32 C32 32 24 18 14 18 C8 18 4 24 4 32 C4 40 8 46 14 46 C24 46 32 32 32 32 Z" stroke="white" stroke-width="2.5" fill="none"/><circle cx="32" cy="32" r="3" fill="white"/></svg>`,
  },
];

/** How many logos to show per batch */
const BATCH_SIZE = 6;

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

/** Pick a random batch of BATCH_SIZE logos, always including the selected one. */
function pickBatch(currentIds: string[], selectedId?: string): string[] {
  const pool = PRESET_LOGOS.map((l) => l.id).filter((id) => !currentIds.includes(id));
  // Shuffle pool
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const picked = pool.slice(0, BATCH_SIZE);
  // If selected logo exists and not in picked, swap one in
  if (selectedId && !picked.includes(selectedId)) {
    picked[0] = selectedId;
  }
  return picked;
}

// ----------------------------------------------------------------------

type LogoPickerProps = {
  selectedLogoId?: string;
  onSelect: (logoId: string, dataUri: string) => void;
};

export function LogoPicker({ selectedLogoId, onSelect }: LogoPickerProps) {
  const theme = useTheme();

  const [visibleIds, setVisibleIds] = useState<string[]>(() =>
    PRESET_LOGOS.slice(0, BATCH_SIZE).map((l) => l.id)
  );

  const handleShuffle = useCallback(() => {
    setVisibleIds((prev) => pickBatch(prev, selectedLogoId));
  }, [selectedLogoId]);

  const visibleLogos = visibleIds
    .map((id) => PRESET_LOGOS.find((l) => l.id === id)!)
    .filter(Boolean);

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 1,
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Or pick a preset logo:
        </Typography>
        <Tooltip title="Shuffle logos">
          <IconButton onClick={handleShuffle} size="small">
            <Iconify icon="mdi:refresh" width={18} />
          </IconButton>
        </Tooltip>
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          gap: { xs: 1, sm: 1.5 },
        }}
      >
        {visibleLogos.map((logo) => {
          const isSelected = selectedLogoId === logo.id;
          return (
            <Box
              key={logo.id}
              onClick={() => onSelect(logo.id, svgToDataUri(logo.svg))}
              sx={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: '1 1 0',
                maxWidth: { xs: 48, sm: 56, md: 64 },
                aspectRatio: '1 / 1',
                borderRadius: 1,
                cursor: 'pointer',
                border: isSelected
                  ? `2px solid ${theme.palette.primary.main}`
                  : `1px solid ${alpha(theme.palette.divider, 0.3)}`,
                bgcolor: isSelected
                  ? alpha(theme.palette.primary.main, 0.12)
                  : alpha(theme.palette.grey[500], 0.08),
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: theme.palette.primary.main,
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                },
                ...(isSelected && {
                  boxShadow: `0 0 0 1px ${theme.palette.primary.main}`,
                }),
              }}
            >
              <Box
                component="img"
                src={svgToDataUri(logo.svg)}
                alt={logo.label}
                sx={{
                  width: '60%',
                  height: '60%',
                  objectFit: 'contain',
                  filter: isSelected ? 'none' : 'opacity(0.7)',
                  transition: 'filter 0.2s ease',
                }}
              />
              {isSelected && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 2,
                    right: 2,
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Iconify icon="mdi:check" width={10} sx={{ color: 'white' }} />
                </Box>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------

/** Get the default (first) preset logo as { id, dataUri }. */
export function getDefaultPresetLogo(): { id: string; dataUri: string } {
  const logo = PRESET_LOGOS[0];
  return { id: logo.id, dataUri: svgToDataUri(logo.svg) };
}
