'use client';

import type { DeploymentProgressDto } from 'src/types/deployment';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { LinearProgress } from '@mui/material';
import Typography from '@mui/material/Typography';

import { primary } from 'src/theme/core';
import { textGradient } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const STATUS_CONFIG: Record<string, { label: string; color: 'default' | 'primary' | 'success' | 'error' | 'warning' | 'info' }> = {
  pending: { label: 'Pending', color: 'warning' },
  running: { label: 'Running', color: 'info' },
  success: { label: 'Success', color: 'success' },
  failed: { label: 'Failed', color: 'error' },
  cancelled: { label: 'Cancelled', color: 'default' },
};

// ----------------------------------------------------------------------

type DeploymentDetailProps = {
  deployment: DeploymentProgressDto;
  onRefresh?: () => void;
};

export function DeploymentDetail({ deployment, onRefresh }: DeploymentDetailProps) {
  const statusConfig = STATUS_CONFIG[deployment.status] || { label: deployment.status, color: 'default' as const };

  const isRunning = deployment.status === 'running' || deployment.status === 'pending';
  const currentStep = deployment.currentStep || 0;
  const totalSteps = deployment.totalSteps || 3;
  const progressPercent = totalSteps > 0 ? Math.round((currentStep / totalSteps) * 100) : 0;

  return (
    <Stack spacing={{ xs: 3, md: 4 }}>
      {/* Header */}
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2}>
        <Box>
          <Box
            component="span"
            sx={{
              ...textGradient('to right, #FFFFFF 0%, #CAFC60 100%'),
              fontSize: { xs: '1.5rem', md: '2rem' },
              fontWeight: 'bold',
            }}
          >
            Your Deployment
          </Box>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            {isRunning
              ? 'Your DEX is being deployed. This may take a few minutes.'
              : deployment.status === 'success'
                ? 'Your DEX has been deployed successfully!'
                : 'View your deployment details below.'}
          </Typography>
        </Box>
        {onRefresh && (
          <Button
            variant="outlined"
            size="small"
            onClick={onRefresh}
            startIcon={<Iconify icon="mdi:refresh" />}
          >
            Refresh
          </Button>
        )}
      </Stack>

      {/* Status & Progress */}
      {isRunning && (
        <Box sx={{ borderRadius: '10px', bgcolor: 'grey.900', p: { xs: 2, md: 4 } }}>
          <Stack spacing={3} alignItems="center" sx={{ py: { xs: 2, md: 4 } }}>
            <Iconify icon="bx:rocket" width={80} height={80} color={primary.main} />
            <Stack spacing={0.5} alignItems="center">
              <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}>
                Deploying Your DEX
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}>
                {deployment.stepName ? `Step: ${deployment.stepName}` : 'Initializing...'}
              </Typography>
            </Stack>
            <Stack sx={{ width: '100%', maxWidth: 500 }} spacing={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Progress
                </Typography>
                <Typography variant="body2" color="text.main">
                  {currentStep}/{totalSteps} ({progressPercent}%)
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={progressPercent} />
            </Stack>
          </Stack>
          <Box sx={{ borderRadius: '10px', border: '1px solid', borderColor: 'divider', p: { xs: 1.5, md: 2 }, mt: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Iconify icon="material-symbols:info-outline" width={20} height={20} color={primary.main} />
              <Typography color="primary.main" sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}>
                The entire process takes approximately 5-7 minutes. Please don&apos;t close this page.
              </Typography>
            </Stack>
          </Box>
        </Box>
      )}

      {/* Deployment Info */}
      <Box sx={{ borderRadius: '10px', bgcolor: 'grey.900', p: { xs: 2, md: 4 } }}>
        <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.25rem' }, mb: { xs: 1.5, md: 2 } }}>
          Deployment Info
        </Typography>
        <Stack spacing={1}>
          <SummaryRow label="Status">
            <Chip label={statusConfig.label} color={statusConfig.color} size="small" />
          </SummaryRow>
          <SummaryRow label="Platform">
            <Typography variant="body2" color="text.main">
              {deployment.platform}
            </Typography>
          </SummaryRow>
          {deployment.url && (
            <SummaryRow label="URL">
              <Link href={deployment.url} target="_blank" underline="always" sx={{ wordBreak: 'break-all', fontSize: '0.875rem' }}>
                {deployment.url} <Iconify icon="mdi:open-in-new" sx={{ width: 14, height: 14, verticalAlign: 'middle' }} />
              </Link>
            </SummaryRow>
          )}
          {deployment.error && (
            <SummaryRow label="Error">
              <Typography variant="body2" color="error.main" sx={{ wordBreak: 'break-all' }}>
                {deployment.error}
              </Typography>
            </SummaryRow>
          )}
          {deployment.vercelProjectName && (
            <SummaryRow label="Vercel Project">
              {deployment.vercelProjectUrl ? (
                <Link href={deployment.vercelProjectUrl} target="_blank" underline="always" sx={{ wordBreak: 'break-all', fontSize: '0.875rem' }}>
                  {deployment.vercelProjectName} <Iconify icon="mdi:open-in-new" sx={{ width: 14, height: 14, verticalAlign: 'middle' }} />
                </Link>
              ) : (
                <Typography variant="body2" color="text.main">
                  {deployment.vercelProjectName}
                </Typography>
              )}
            </SummaryRow>
          )}
          {deployment.githubRepoUrl && (
            <SummaryRow label="GitHub Repository">
              <Link href={deployment.githubRepoUrl} target="_blank" underline="always" sx={{ wordBreak: 'break-all', fontSize: '0.875rem' }}>
                {deployment.githubOwner && deployment.githubRepo
                  ? `${deployment.githubOwner}/${deployment.githubRepo}`
                  : deployment.githubRepoUrl}{' '}
                <Iconify icon="mdi:open-in-new" sx={{ width: 14, height: 14, verticalAlign: 'middle' }} />
              </Link>
            </SummaryRow>
          )}
          <SummaryRow label="Created">
            <Typography variant="body2" color="text.main">
              {deployment.createdAt ? new Date(deployment.createdAt).toLocaleString() : '-'}
            </Typography>
          </SummaryRow>
          {deployment.updatedAt && (
            <SummaryRow label="Updated">
              <Typography variant="body2" color="text.main">
                {new Date(deployment.updatedAt).toLocaleString()}
              </Typography>
            </SummaryRow>
          )}
        </Stack>
      </Box>

      
    </Stack>
  );
}

// ----------------------------------------------------------------------

function SummaryRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Box
      sx={{
        bgcolor: 'grey.800',
        px: { xs: 1.5, md: 2.5 },
        py: { xs: 1, md: 1.5 },
        borderRadius: '10px',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        gap: { xs: 1, sm: 0 },
      }}
    >
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ fontSize: { xs: '0.875rem', md: '1rem' }, flexShrink: 0, mr: 2 }}
      >
        {label}
      </Typography>
      {children}
    </Box>
  );
}
