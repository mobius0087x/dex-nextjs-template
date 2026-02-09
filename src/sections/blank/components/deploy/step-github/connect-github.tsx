'use client';

import type { DeploymentStatusDto } from 'src/types/deployment';

import { useRef, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { useOAuthState } from 'src/hooks/use-oauth-state';

import { primary } from 'src/theme/core';
import { CONFIG } from 'src/config-global';

import { Iconify } from 'src/components/iconify';

import type { StepComponentProps } from '../../../types';

// ----------------------------------------------------------------------

const POPUP_WIDTH = 600;
const POPUP_HEIGHT = 700;

export function ConnectGithub({ formData, onFormDataChange, onValidationChange }: StepComponentProps) {
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const popupRef = useRef<Window | null>(null);
  const repositoryName = formData?.repositoryName || '';
  const projectName = formData?.projectName || '';

  const githubOAuthState = formData?.githubOAuthState as string | undefined;
  const deploymentStatus = formData?.deploymentStatus as DeploymentStatusDto | undefined;
  const refetchDeploymentStatus = formData?.refetchDeploymentStatus as (() => void) | undefined;

  // Derive connected state from deployment status
  const isConnected = deploymentStatus?.github?.connected ?? false;
  const githubUsername = deploymentStatus?.github?.username;

  // Default repositoryName from projectName (spaces → hyphens)
  useEffect(() => {
    if (!repositoryName && projectName) {
      const defaultRepoName = projectName.trim().replace(/\s+/g, '-').toLowerCase();
      onFormDataChange?.({ repositoryName: defaultRepoName });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      if (type !== 'oauth_callback' || provider !== 'github') return;

      setIsAuthorizing(false);
      popupRef.current = null;

      if (status === 'success') {
        // Refresh deployment status to get the updated GitHub connection state
        refetchDeploymentStatus?.();
        // Refresh OAuth state for future re-authorization (old state was consumed)
        githubOAuthRefresh.generateAsync().then((newState) => {
          onFormDataChange?.({ githubOAuthState: newState });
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
  const githubOAuthRefresh = useOAuthState('github');

  const openOAuthPopup = () => {
    if (!githubOAuthState) return;

    const params = new URLSearchParams({
      client_id: CONFIG.github.clientId,
      scope: 'repo workflow',
      state: githubOAuthState,
      redirect_uri: `${window.location.origin}/api/auth/callback/github/`,
    });

    const url = `https://github.com/login/oauth/authorize?${params.toString()}`;

    // Center the popup on screen
    const left = window.screenX + (window.outerWidth - POPUP_WIDTH) / 2;
    const top = window.screenY + (window.outerHeight - POPUP_HEIGHT) / 2;

    const popup = window.open(
      url,
      'github-oauth',
      `width=${POPUP_WIDTH},height=${POPUP_HEIGHT},left=${left},top=${top},toolbar=no,menubar=no,location=yes,status=no`
    );

    if (popup) {
      popupRef.current = popup;
      setIsAuthorizing(true);
      popup.focus();
    }
  };
  
  const handleRepositoryNameChange = (value: string) => {
    onFormDataChange?.({ repositoryName: value });
    onValidationChange?.(value.trim().length > 0);
  };
  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Stack spacing={0.5}>
        <Typography 
          variant="h5"
          sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
        >
          Connect GitHub Accountb
        </Typography>
        <Typography 
          variant="body1" 
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          Authorize Liberfi to access your GitHub account. We&apos;ll fork the DEX template repository to your account.
        </Typography>
      </Stack>
      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: { xs: 2, md: 4 } }}>
        {!isConnected ?
          <Stack spacing={{ xs: 1.5, md: 2 }}>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: { xs: 2, md: 4 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Why we need GitHub access?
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
                  <Iconify icon="dashicons:yes" color={primary.main} /> Fork the DEX template to your repository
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
                  <Iconify icon="dashicons:yes" color={primary.main} /> Create deployment webhooks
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
                  <Iconify icon="dashicons:yes" color={primary.main} /> Enable automatic updates and version control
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
                disabled={!githubOAuthState || isAuthorizing}
                onClick={openOAuthPopup}
              >
                <Iconify icon="mdi:github" sx={{ mr: 1, width: { xs: 18, md: 20 }, height: { xs: 18, md: 20 } }} />
                {isAuthorizing ? 'Waiting for authorization…' : 'Authorize with GitHub'}
              </Button>
            </Box>

            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: { xs: 2, md: 4 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Required in future steps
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
                  · An self-own GitHub Account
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
                  · A Vercel Account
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
                  · A fully controlled Wallet
                </Typography>
              </Stack>
            </Box>

          </Stack>
          : <Stack spacing={{ xs: 2, md: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 } }}>
                <Iconify icon="mdi:github" sx={{ width: 28, height: 28 }} />
                <Stack>
                  <Typography 
                    variant="h6"
                    sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
                  >
                    Connected as <Typography variant="h6" component="span" color="primary.main">@{githubUsername || 'unknown'}</Typography>
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    GitHub account successfully authorized
                  </Typography>
                </Stack>
              </Box>
              <Button
                variant="outlined"
                size="small"
                disabled={!githubOAuthState || isAuthorizing}
                onClick={openOAuthPopup}
                sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}
              >
                <Iconify icon="mdi:swap-horizontal" sx={{ mr: 0.5, width: 18, height: 18 }} />
                {isAuthorizing ? 'Switching…' : 'Switch Account'}
              </Button>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: { xs: 2, md: 4 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Repository Configuration
              </Typography>
              <Stack spacing={0.5} sx={{ mt: { xs: 1.5, md: 2 } }}>
                <Typography 
                  variant="body1" 
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  Repository Name 
                </Typography>
                <TextField
                  fullWidth
                  placeholder="my-liberfi-dex"
                  value={repositoryName}
                  onChange={(e) => handleRepositoryNameChange(e.target.value)}
                  size="small"
                />
                <Typography 
                  variant='body2' 
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}
                >
                  This will be created at: github.com/{githubUsername || 'username'}/{repositoryName || 'my-liberfi-dex'}
                </Typography>
              </Stack>
            </Box>
          </Stack>
        }


      </Box>
    </Stack>
  );
}