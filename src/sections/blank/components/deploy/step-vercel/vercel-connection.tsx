'use client';

import type { DeploymentStatusDto } from 'src/types/deployment';

import { useRef, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { useOAuthState } from 'src/hooks/use-oauth-state';

import { primary } from 'src/theme/core';
import { CONFIG } from 'src/config-global';

import { Iconify } from 'src/components/iconify';

import type { StepComponentProps } from '../../../types';

// ----------------------------------------------------------------------

const POPUP_WIDTH = 600;
const POPUP_HEIGHT = 700;

export function VercelConnection({
  formData,
  onFormDataChange,
  onValidationChange,
}: StepComponentProps) {
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const popupRef = useRef<Window | null>(null);

  const vercelOAuthState = formData?.vercelOAuthState as string | undefined;
  const deploymentStatus = formData?.deploymentStatus as DeploymentStatusDto | undefined;
  const refetchDeploymentStatus = formData?.refetchDeploymentStatus as (() => void) | undefined;

  // Derive connected state from deployment status
  const isConnected = deploymentStatus?.vercel?.connected ?? false;
  const vercelUsername = deploymentStatus?.vercel?.username;
  const vercelTeamId = deploymentStatus?.vercel?.teamId;

  // Update parent validation when connection status changes
  useEffect(() => {
    if (isConnected) {
      onValidationChange?.(true);
    }
  }, [isConnected, onValidationChange]);

  // Listen for postMessage from the OAuth popup
  const handleOAuthMessage = useCallback(
    (event: MessageEvent) => {
      // Only accept messages from same origin
      if (event.origin !== window.location.origin) return;

      const { type, provider, status } = event.data || {};
      if (type !== 'oauth_callback' || provider !== 'vercel') return;

      setIsAuthorizing(false);
      popupRef.current = null;

      if (status === 'success') {
        // Refresh deployment status to get the updated Vercel connection state
        refetchDeploymentStatus?.();
        // Refresh OAuth state for future re-authorization (old state was consumed)
        vercelOAuthRefresh.generateAsync().then((newState) => {
          onFormDataChange?.({ vercelOAuthState: newState });
        });
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [refetchDeploymentStatus, onFormDataChange]
  );

  useEffect(() => {
    window.addEventListener('message', handleOAuthMessage);
    return () => window.removeEventListener('message', handleOAuthMessage);
  }, [handleOAuthMessage]);

  // Check if the popup was closed manually (without completing OAuth)
  useEffect(() => {
    if (!isAuthorizing) return undefined;

    const interval = setInterval(() => {
      if (popupRef.current && popupRef.current.closed) {
        setIsAuthorizing(false);
        popupRef.current = null;
      }
    }, 500);

    return () => clearInterval(interval);
  }, [isAuthorizing]);

  // For refreshing OAuth state after successful authorization
  const vercelOAuthRefresh = useOAuthState('vercel');

  const openOAuthPopup = () => {
    if (!vercelOAuthState) return;

    // Vercel integration OAuth uses the integration page URL
    const params = new URLSearchParams({
      state: vercelOAuthState,
      redirect_uri: `${window.location.origin}/api/auth/callback/vercel/`,
    });

    const url = `https://vercel.com/integrations/${CONFIG.vercel.integrationSlug}/new?${params.toString()}`;

    // Center the popup on screen
    const left = window.screenX + (window.outerWidth - POPUP_WIDTH) / 2;
    const top = window.screenY + (window.outerHeight - POPUP_HEIGHT) / 2;

    const popup = window.open(
      url,
      'vercel-oauth',
      `width=${POPUP_WIDTH},height=${POPUP_HEIGHT},left=${left},top=${top},toolbar=no,menubar=no,location=yes,status=no`
    );

    if (popup) {
      popupRef.current = popup;
      setIsAuthorizing(true);
      popup.focus();
    }
  };

  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Stack spacing={0.5}>
        <Typography variant="h5" sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}>
          Connect to Vercel
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          Connect your Vercel account to enable automatic deployments from your GitHub repository.
        </Typography>
      </Stack>
      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: { xs: 2, md: 4 } }}>
        {!isConnected ? (
          <Stack spacing={{ xs: 1.5, md: 2 }}>
            <Box
              sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: { xs: 2, md: 4 } }}
            >
              <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
                What is Vercel?
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
              >
                Vercel is a cloud platform for hosting web applications with automatic SSL, CDN, and
                CI/CD.
              </Typography>
              <Stack spacing={0.5} sx={{ mt: { xs: 1.5, md: 2 } }}>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  <Iconify icon="dashicons:yes" color={primary.main} /> Automatic deployments on
                  every commit
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  <Iconify icon="dashicons:yes" color={primary.main} /> Global CDN for fast loading
                  worldwide
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  <Iconify icon="dashicons:yes" color={primary.main} /> Free SSL certificates and
                  custom domains
                </Typography>
              </Stack>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{
                  mt: { xs: 2, md: 3 },
                  fontSize: { xs: '0.875rem', md: '1rem' },
                  py: { xs: 1, md: 1.5 },
                }}
                size="medium"
                disabled={!vercelOAuthState || isAuthorizing}
                onClick={openOAuthPopup}
              >
                <Iconify
                  icon="ri:vercel-fill"
                  sx={{ mr: 1, width: { xs: 18, md: 20 }, height: { xs: 18, md: 20 } }}
                />
                {isAuthorizing ? 'Waiting for authorization…' : 'Authorize with Vercel'}
              </Button>
            </Box>

            <Box
              sx={{
                width: '100%',
                borderRadius: '10px',
                border: '1px solid',
                borderColor: 'divider',
                p: { xs: 1.5, md: 2 },
              }}
            >
              <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
                Don&apos;t have a Vercel account?
              </Typography>
              <Link
                href="https://vercel.com/signup"
                target="_blank"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mt: 1,
                  fontSize: { xs: '0.875rem', md: '1rem' },
                }}
              >
                Create free account on Vercel <Iconify icon="mdi:open-in-new" />
              </Link>
            </Box>
          </Stack>
        ) : (
          <Stack spacing={{ xs: 2, md: 3 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 1,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 } }}>
                <Iconify icon="ri:vercel-fill" sx={{ width: 28, height: 28 }} />
                <Stack>
                  <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
                    Connected
                  </Typography>
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    {vercelTeamId
                      ? `Team: ${vercelTeamId}`
                      : 'Vercel account successfully authorized'}
                  </Typography>
                </Stack>
              </Box>
              <Button
                variant="outlined"
                size="small"
                disabled={!vercelOAuthState || isAuthorizing}
                onClick={openOAuthPopup}
                sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}
              >
                <Iconify icon="mdi:swap-horizontal" sx={{ mr: 0.5, width: 18, height: 18 }} />
                {isAuthorizing ? 'Switching…' : 'Switch Account'}
              </Button>
            </Box>
          </Stack>
        )}
      </Box>
    </Stack>
  );
}
