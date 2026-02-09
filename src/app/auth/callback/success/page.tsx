'use client';

import { useEffect } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

import { useSearchParams } from 'src/routes/hooks';

// ----------------------------------------------------------------------

/**
 * OAuth callback success page.
 *
 * After the backend finishes the OAuth code-exchange it redirects to this page.
 * This page sends a `postMessage` to the opener (parent) window with the result
 * and then closes itself.
 *
 * Expected query params from the backend redirect:
 *   ?provider=github          – which provider finished
 *   &status=success|error     – outcome
 *   &message=...              – optional human-readable message
 */
export default function OAuthCallbackSuccessPage() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const provider = searchParams.get('provider') || 'unknown';
    const status = searchParams.get('status') || 'success';
    const message = searchParams.get('message') || '';

    const payload = {
      type: 'oauth_callback',
      provider,
      status,
      message,
    };

    // Notify the parent (opener) window
    if (window.opener) {
      window.opener.postMessage(payload, window.location.origin);
    }

    // Close the popup after a short delay so the message is delivered
    const timer = setTimeout(() => {
      window.close();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchParams]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: 2,
      }}
    >
      <CircularProgress />
      <Typography variant="body1" color="text.secondary">
        Authorization complete. This window will close automatically…
      </Typography>
    </Box>
  );
}
